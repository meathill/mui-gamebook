import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

interface AuditOptions {
  baseUrl: string;
  routes: string[];
  json: boolean;
  help: boolean;
}

interface LighthouseAuditEntry {
  numericValue?: number;
  displayValue?: string;
  details?: {
    items?: Array<{
      numTasks?: number;
      mainDocumentTransferSize?: number;
    }>;
  };
}

interface LighthouseReport {
  categories?: {
    performance?: {
      score?: number | null;
    };
  };
  audits?: Record<string, LighthouseAuditEntry>;
}

interface RouteMetric {
  route: string;
  score: number;
  fcpMs: number;
  lcpMs: number;
  tbtMs: number;
  cls: number;
  numTasks: number;
  docBytes: number;
  warnings: string[];
}

const DEFAULT_BASE_URL = 'https://muistory.com';
const DEFAULT_ROUTES = ['/', '/games', '/play/zhumadian-exorcist', '/pricing', '/blog'];

const THRESHOLDS = {
  cls: 0.1,
  tbtMs: 200,
  numTasks: 3000,
};

function parseArgs(argv: string[]): AuditOptions {
  let baseUrl = DEFAULT_BASE_URL;
  let routes = [...DEFAULT_ROUTES];
  let json = false;
  let help = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      help = true;
    } else if (arg === '--json') {
      json = true;
    } else if (arg === '--base-url' && argv[i + 1]) {
      baseUrl = argv[i + 1].replace(/\/+$/, '');
      i += 1;
    } else if (arg.startsWith('--base-url=')) {
      baseUrl = arg.slice('--base-url='.length).replace(/\/+$/, '');
    } else if (arg === '--routes' && argv[i + 1]) {
      routes = argv[i + 1]
        .split(',')
        .map((r) => r.trim())
        .filter(Boolean);
      i += 1;
    } else if (arg.startsWith('--routes=')) {
      routes = arg
        .slice('--routes='.length)
        .split(',')
        .map((r) => r.trim())
        .filter(Boolean);
    }
  }

  return { baseUrl, routes, json, help };
}

function printHelp(): void {
  console.log(`用法: pnpm run audit:cwv [-- --base-url <url>] [--routes </a,/b>] [--json]

选项:
  --base-url <url>   目标站点根地址，默认 ${DEFAULT_BASE_URL}
  --routes <list>    逗号分隔的路由列表，默认 ${DEFAULT_ROUTES.join(',')}
  --json             以 JSON 格式输出原始指标
  -h, --help         显示帮助信息`);
}

function runLighthouseForUrl(url: string, outputPath: string): LighthouseReport {
  const result = spawnSync(
    'pnpx',
    [
      'lighthouse@latest',
      url,
      '--only-categories=performance',
      '--form-factor=mobile',
      '--chrome-flags=--headless=new --no-sandbox',
      '--output=json',
      `--output-path=${outputPath}`,
      '--quiet',
    ],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] },
  );

  if (result.status !== 0) {
    throw new Error(`Lighthouse 执行失败 (${url}): ${result.stderr || result.stdout}`);
  }

  return JSON.parse(readFileSync(outputPath, 'utf8')) as LighthouseReport;
}

function collectWarnings(metric: Omit<RouteMetric, 'warnings'>): string[] {
  const warnings: string[] = [];
  if (metric.cls > THRESHOLDS.cls) {
    warnings.push(`CLS ${metric.cls.toFixed(3)} > ${THRESHOLDS.cls}`);
  }
  if (metric.tbtMs > THRESHOLDS.tbtMs) {
    warnings.push(`TBT ${Math.round(metric.tbtMs)}ms > ${THRESHOLDS.tbtMs}ms`);
  }
  if (metric.numTasks > THRESHOLDS.numTasks) {
    warnings.push(`Tasks ${metric.numTasks} > ${THRESHOLDS.numTasks}`);
  }
  return warnings;
}

function extractMetric(route: string, report: LighthouseReport): RouteMetric {
  const audits = report.audits ?? {};
  const diag = audits.diagnostics?.details?.items?.[0];
  const base = {
    route,
    score: Math.round((report.categories?.performance?.score ?? 0) * 100),
    fcpMs: Math.round(audits['first-contentful-paint']?.numericValue ?? 0),
    lcpMs: Math.round(audits['largest-contentful-paint']?.numericValue ?? 0),
    tbtMs: Math.round(audits['total-blocking-time']?.numericValue ?? 0),
    cls: Number((audits['cumulative-layout-shift']?.numericValue ?? 0).toFixed(4)),
    numTasks: diag?.numTasks ?? 0,
    docBytes: diag?.mainDocumentTransferSize ?? 0,
  };

  return {
    ...base,
    warnings: collectWarnings(base),
  };
}

function formatSeconds(ms: number): string {
  return `${(ms / 1000).toFixed(2)}s`;
}

function printMarkdownTable(metrics: RouteMetric[]): void {
  console.log('| Route | Score | FCP | LCP | TBT | CLS | Tasks | Doc KB | Status |');
  console.log('|---|---:|---:|---:|---:|---:|---:|---:|---|');
  for (const m of metrics) {
    const status = m.warnings.length === 0 ? 'OK' : `WARN: ${m.warnings.join('; ')}`;
    console.log(
      `| ${m.route} | ${m.score} | ${formatSeconds(m.fcpMs)} | ${formatSeconds(m.lcpMs)} | ${m.tbtMs}ms | ${m.cls} | ${m.numTasks} | ${(m.docBytes / 1024).toFixed(1)} | ${status} |`,
    );
  }
}

function main(): void {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    printHelp();
    return;
  }

  const workDir = mkdtempSync(join(tmpdir(), 'cwv-audit-'));
  const results: RouteMetric[] = [];

  try {
    for (let i = 0; i < options.routes.length; i += 1) {
      const route = options.routes[i].startsWith('/') ? options.routes[i] : `/${options.routes[i]}`;
      const targetUrl = `${options.baseUrl}${route}`;
      if (!options.json) {
        console.error(`[audit:cwv] 正在检测 ${targetUrl} ...`);
      }
      const report = runLighthouseForUrl(targetUrl, join(workDir, `report-${i}.json`));
      results.push(extractMetric(route, report));
    }
  } finally {
    rmSync(workDir, { recursive: true, force: true });
  }

  if (options.json) {
    console.log(JSON.stringify(results, null, 2));
  } else {
    printMarkdownTable(results);
  }

  const hasFailure = results.some((r) => r.warnings.length > 0);
  if (hasFailure) {
    process.exitCode = 1;
  }
}

main();
