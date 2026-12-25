'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { authClient } from '@/lib/auth-client';
import { useDialog } from '@/components/Dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { NativeSelect } from '@/components/ui/native-select';
import { isSupportedLocale, LOCALE_BCP47, type Locale } from '@/i18n/config';
import {
  buildAntigravityConfig,
  buildClaudeCodeCommand,
  buildGenericMcpConfig,
  buildOpenCodeConfig,
  MCP_ENDPOINT,
} from '@/lib/skills/setup';

interface ApiKeyRow {
  id: string;
  name: string | null;
  start: string | null;
  prefix: string | null;
  enabled: boolean;
  expiresAt: Date | string | null;
  lastRequest: Date | string | null;
  createdAt: Date | string;
  metadata?: Record<string, unknown> | string | null;
}

interface McpExample {
  id: string;
  label: string;
  paths: string;
  code: string;
}

function formatDate(value: Date | string | null | undefined, locale: Locale): string {
  if (!value) return '—';
  const date = typeof value === 'string' ? new Date(value) : value;
  return date.toLocaleString(LOCALE_BCP47[locale]);
}

function readTail(metadata: ApiKeyRow['metadata']): string | null {
  if (!metadata) return null;
  if (typeof metadata === 'string') {
    try {
      const parsed: unknown = JSON.parse(metadata);
      if (parsed && typeof parsed === 'object' && 'tail' in parsed) {
        const tail = (parsed as { tail?: unknown }).tail;
        return typeof tail === 'string' ? tail : null;
      }
    } catch {
      return null;
    }
    return null;
  }
  const tail = metadata.tail;
  return typeof tail === 'string' ? tail : null;
}

function formatKeyLabel(item: ApiKeyRow): string {
  const head = item.start || item.prefix || 'mgb_';
  const tail = readTail(item.metadata);
  return tail ? `${head}…${tail}` : `${head}…`;
}

const EXPIRY_OPTIONS = [
  { value: '0', key: 'never', seconds: 0 },
  { value: '30', key: 'd30', seconds: 60 * 60 * 24 * 30 },
  { value: '90', key: 'd90', seconds: 60 * 60 * 24 * 90 },
  { value: '365', key: 'd365', seconds: 60 * 60 * 24 * 365 },
] as const;

export default function ApiKeysPage() {
  const t = useTranslations('my.apiKeys');
  const rawLocale = useLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : 'zh';
  const dialog = useDialog();
  const [keys, setKeys] = useState<ApiKeyRow[]>([]);
  const [name, setName] = useState('mui-gamebook-mcp');
  const [expiry, setExpiry] = useState<string>('0');
  const [newKey, setNewKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [exampleId, setExampleId] = useState('generic');
  const [copiedExample, setCopiedExample] = useState(false);

  const examples = useMemo<McpExample[]>(() => {
    const key = newKey || '<YOUR_API_KEY>';
    return [
      {
        id: 'generic',
        label: t('examples.generic.label'),
        paths: t('examples.generic.paths'),
        code: buildGenericMcpConfig(key),
      },
      {
        id: 'claude',
        label: t('examples.claude.label'),
        paths: t('examples.claude.paths'),
        code: buildClaudeCodeCommand(key),
      },
      {
        id: 'mimo',
        label: t('examples.mimo.label'),
        paths: t('examples.mimo.paths'),
        code: buildGenericMcpConfig(key).replace('"url"', '"type": "remote", "url"'),
      },
      {
        id: 'opencode',
        label: t('examples.opencode.label'),
        paths: t('examples.opencode.paths'),
        code: buildOpenCodeConfig(key),
      },
      {
        id: 'antigravity',
        label: t('examples.antigravity.label'),
        paths: t('examples.antigravity.paths'),
        code: buildAntigravityConfig(key),
      },
    ];
  }, [newKey, t]);

  const activeExample = examples.find((e) => e.id === exampleId) ?? examples[0];

  const loadKeys = useCallback(async () => {
    setLoading(true);
    const { data, error: listError } = await authClient.apiKey.list();
    if (listError) {
      setError(listError.message || t('loadError'));
    } else {
      setKeys((data?.apiKeys as ApiKeyRow[]) || []);
      setError(null);
    }
    setLoading(false);
  }, [t]);

  useEffect(() => {
    void loadKeys();
  }, [loadKeys]);

  async function handleCreate() {
    if (!name.trim()) {
      setError(t('nameRequired'));
      return;
    }
    setSubmitting(true);
    setError(null);
    const expirySeconds = EXPIRY_OPTIONS.find((o) => o.value === expiry)?.seconds ?? 0;
    const createPayload: Parameters<typeof authClient.apiKey.create>[0] = {
      name: name.trim(),
      metadata: {},
    };
    // 默认不过期；仅在用户显式选择时限时传 expiresIn
    if (expirySeconds > 0) createPayload.expiresIn = expirySeconds;
    const { data, error: createError } = await authClient.apiKey.create(createPayload);
    if (!createError && data?.key) {
      const tail = data.key.slice(-6);
      await authClient.apiKey.update({
        keyId: data.id,
        metadata: { tail },
      });
    }
    setSubmitting(false);
    if (createError || !data?.key) {
      setError(createError?.message || t('createError'));
      return;
    }
    setNewKey(data.key);
    await loadKeys();
  }

  async function handleRevoke(id: string) {
    const confirmed = await dialog.confirm(t('revokeConfirm'), t('revokeTitle'), {
      confirmText: t('revoke'),
      cancelText: t('cancel'),
    });
    if (!confirmed) return;
    setError(null);
    const { error: deleteError } = await authClient.apiKey.delete({ keyId: id });
    if (deleteError) {
      setError(deleteError.message || t('deleteError'));
      return;
    }
    await loadKeys();
  }

  async function handleCopy() {
    if (!newKey) return;
    await navigator.clipboard.writeText(`Bearer ${newKey}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  async function handleCopyExample() {
    await navigator.clipboard.writeText(activeExample.code);
    setCopiedExample(true);
    window.setTimeout(() => setCopiedExample(false), 2000);
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-gray-900">{t('title')}</h1>
        <p className="mt-1 text-sm text-gray-500">
          {t('descBefore')}
          <code className="bg-gray-100 px-1 rounded">{MCP_ENDPOINT}</code>
          {t('descAfter')}
        </p>
      </header>

      {error ? <div className="rounded-lg bg-red-50 text-red-700 px-4 py-3 text-sm">{error}</div> : null}

      {newKey ? (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 space-y-3">
          <p className="text-sm font-medium text-green-800">{t('newKeyNotice')}</p>
          <code className="block break-all bg-white border border-green-200 rounded px-3 py-2 text-sm">{newKey}</code>
          <div className="flex flex-wrap gap-2">
            <Button onClick={handleCopy}>{copied ? t('copiedBearer') : t('copyBearer')}</Button>
            <Button
              variant="secondary"
              onClick={() => setNewKey(null)}>
              {t('saved')}
            </Button>
          </div>
        </div>
      ) : null}

      <section className="rounded-xl border border-gray-200 bg-white p-4 space-y-3">
        <h2 className="font-semibold text-gray-900">{t('createHeading')}</h2>
        <div className="flex flex-wrap items-stretch gap-2">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('namePlaceholder')}
            className="h-10 min-w-[200px] flex-1"
          />
          <NativeSelect
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            wrapperClassName="w-auto"
            className="h-10 bg-white text-gray-700">
            {EXPIRY_OPTIONS.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}>
                {t(`expiry.${opt.key}`)}
              </option>
            ))}
          </NativeSelect>
          <Button
            size="lg"
            onClick={handleCreate}
            disabled={submitting}>
            {submitting ? t('creating') : t('create')}
          </Button>
        </div>
        <p className="text-xs text-gray-500">{t('expiryHint')}</p>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-semibold text-gray-900">{t('mcpHeading')}</h2>
            <p className="text-xs text-gray-500">{t('mcpSubtitle')}</p>
          </div>
          <Button
            size="sm"
            variant="secondary"
            onClick={handleCopyExample}>
            {copiedExample ? t('copied') : t('copyConfig')}
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {examples.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setExampleId(item.id)}
              className={`rounded-full px-3 py-1.5 text-xs transition-colors ${
                item.id === exampleId ? 'bg-violet-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}>
              {item.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-500">{activeExample.paths}</p>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 text-gray-100 px-3 py-3 text-xs leading-relaxed">
          <code>{activeExample.code}</code>
        </pre>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-500">
            <tr>
              <th className="px-4 py-3">{t('table.name')}</th>
              <th className="px-4 py-3">{t('table.key')}</th>
              <th className="px-4 py-3">{t('table.createdAt')}</th>
              <th className="px-4 py-3">{t('table.lastUsed')}</th>
              <th className="px-4 py-3">{t('table.expires')}</th>
              <th className="px-4 py-3">{t('table.status')}</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-8 text-center text-gray-400">
                  {t('table.loading')}
                </td>
              </tr>
            ) : keys.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-8 text-center text-gray-400">
                  {t('table.empty')}
                </td>
              </tr>
            ) : (
              keys.map((item) => (
                <tr
                  key={item.id}
                  className="border-t border-gray-100">
                  <td className="px-4 py-3 font-medium text-gray-900">{item.name || t('table.unnamed')}</td>
                  <td className="px-4 py-3 font-mono text-xs text-gray-600">{formatKeyLabel(item)}</td>
                  <td className="px-4 py-3 text-gray-600">{formatDate(item.createdAt, locale)}</td>
                  <td className="px-4 py-3 text-gray-600">{formatDate(item.lastRequest, locale)}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {item.expiresAt ? formatDate(item.expiresAt, locale) : t('table.neverExpires')}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs ${
                        item.enabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                      }`}>
                      {item.enabled ? t('table.enabled') : t('table.disabled')}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleRevoke(item.id)}>
                      {t('revoke')}
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}
