import Link from 'next/link';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr';
import { getPublicSiteUrl } from '@mui-gamebook/site-common/utils';
import { getFeaturedGames } from '@/lib/games';

import JsonLd from '@/components/JsonLd';
import {
  HeroSection,
  FeaturesSection,
  HighlightsSection,
  FaqSection,
  GameCard,
  WorkflowSection,
  SkillsSection,
  CtaSection,
  BlogPreviewSection,
  AiCreationInfographic,
} from '@/components/home';

export const revalidate = 3600;

// Bing 高展示搜索词对应的作品固定出现在首页精选（issue #5）
const FEATURED_SLUGS = ['zhumadian-exorcist', 'the-steam-punk-dream-of-the-red-chamber'];
// FAQ 内容的 key 列表：FaqSection 渲染与 FAQPage 结构化数据共用一份
const FAQ_KEYS = ['whatIs', 'howCreate', 'pricing', 'export', 'aiRole'];

const HOME_TITLE = '姆伊游戏书 — 在线互动小说 · 文字冒险创作 · Markdown 游戏书平台';
const HOME_DESCRIPTION =
  '姆伊游戏书是免费的在线互动小说与文字冒险制作平台。接入顶尖大模型与全模态 AI 辅助创作工具（生图/视频/音乐/配音/声音克隆），内置随时恭候的 AI Chatbot 灵感副驾。免费开始创作，订阅可解锁全部能力与更高算力。用 Markdown 轻松创作文字冒险与互动小说，一键发布分享，海量作品即开即玩。';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: { absolute: HOME_TITLE },
    description: HOME_DESCRIPTION,
    alternates: { canonical: '/' },
    openGraph: {
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      type: 'website',
      locale: 'zh_CN',
      siteName: '姆伊游戏书',
      url: '/',
      images: [{ url: '/hero-bg.png', width: 1200, height: 630 }],
    },
  };
}

export default async function Home() {
  // Headless 模式：读 process.env（OpenNext 会把 wrangler vars 注入），避免
  // getCloudflareContext 参与公开首页渲染路径（issue #22）。
  // wrangler types 把 HEADLESS_MODE 推断成字面量 "false"，显式加宽以免部署改成 "true" 时比较被判无交集。
  if ((process.env.HEADLESS_MODE as string | undefined) === 'true') {
    if (!process.env.COOKIE_DOMAIN) {
      throw new Error('HEADLESS_MODE 启用时必须配置 COOKIE_DOMAIN');
    }
    redirect('/admin');
  }

  const [games, t] = await Promise.all([
    getFeaturedGames({ pinnedSlugs: FEATURED_SLUGS, limit: 6 }),
    getTranslations('home'),
  ]);

  const baseUrl = getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const websiteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: '姆伊游戏书',
    alternateName: ['MuiStory', 'Muistory'],
    url: baseUrl,
    description: HOME_DESCRIPTION,
    inLanguage: 'zh-CN',
  };
  const faqItems = FAQ_KEYS.map((key) => ({
    key,
    question: t(`faq.${key}.question`),
    answer: t(`faq.${key}.answer`),
  }));
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={websiteLd} />
      <JsonLd data={faqLd} />

      {/* Hero */}
      <HeroSection />

      {/* 全模态 AI 创作套件与灵感副驾信息图 */}
      <AiCreationInfographic />

      {/* 功能亮点 */}
      <FeaturesSection />

      {/* 详细卖点 */}
      <HighlightsSection />

      {/* 创作流程 */}
      <WorkflowSection />

      {/* Agent Skills */}
      <SkillsSection />

      {/* 精选作品 */}
      {games.length > 0 && (
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{t('recentGames')}</h2>
                <p className="mt-2 text-gray-600">{t('recentGamesSubtitle')}</p>
              </div>
              <Link
                href="/games"
                className="inline-flex items-center gap-1 text-gray-600 hover:text-gray-900 font-medium text-sm shrink-0">
                {t('viewAll')}
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {games.map((game) => (
                <GameCard
                  key={game.slug}
                  game={game}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Blog 预览 */}
      <BlogPreviewSection />

      {/* FAQ */}
      <FaqSection
        title={t('faq.title')}
        subtitle={t('faq.subtitle')}
        items={faqItems}
      />

      {/* CTA */}
      <CtaSection />
    </div>
  );
}
