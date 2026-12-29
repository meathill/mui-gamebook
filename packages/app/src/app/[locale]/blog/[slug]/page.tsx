import { cache } from 'react';
import Image from 'next/image';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { ArrowLeftIcon, CalendarIcon, TagIcon } from '@phosphor-icons/react/dist/ssr';
import {
  buildLocaleAlternates,
  LOCALE_BCP47,
  LOCALE_CMS_MAP,
  LOCALE_OG,
  LOCALE_SITE_NAME,
  locales,
  withLocalePrefix,
  type Locale,
} from '@/i18n/config';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { getCategoryLabel, getPostAvailableLocales, getPostBySlug, stripLeadingCoverImage } from '@/lib/blog';
import { formatLongDate, getPublicSiteUrl } from '@mui-gamebook/site-common/utils';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { buildOptimizedImageUrl } from '../../../../../image-loader';

export const revalidate = 86400;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

const getCachedPostBySlug = cache((slug: string, cmsLocale: string) => getPostBySlug(slug, { locale: cmsLocale }));

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const [post, availableLocales, t] = await Promise.all([
    getCachedPostBySlug(slug, LOCALE_CMS_MAP[locale]),
    getPostAvailableLocales(slug),
    getTranslations({ locale, namespace: 'blog' }),
  ]);
  const baseUrl = getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const siteName = LOCALE_SITE_NAME[locale];

  if (!post) {
    return {
      title: t('notFound'),
      robots: { index: false, follow: true },
    };
  }

  const activeLocales = availableLocales.includes(locale) ? availableLocales : [locale, ...availableLocales];
  const alternateOgLocales = locales
    .filter((loc) => loc !== locale && activeLocales.includes(loc))
    .map((loc) => LOCALE_OG[loc]);

  const ogImages = post.coverUrl
    ? [
        {
          url: post.coverUrl.startsWith('http') ? post.coverUrl : `${baseUrl}${post.coverUrl}`,
          width: 1200,
          height: 630,
          alt: t('coverAlt', { title: post.title }),
        },
      ]
    : [
        {
          url: `${baseUrl}/hero-bg.png`,
          width: 1200,
          height: 630,
          alt: `${post.title} - ${siteName}`,
        },
      ];

  return {
    title: post.title,
    description: post.description,
    alternates: buildLocaleAlternates(`/blog/${slug}`, locale, availableLocales),
    openGraph: {
      title: `${post.title} | ${siteName}`,
      description: post.description,
      type: 'article',
      locale: LOCALE_OG[locale],
      ...(alternateOgLocales.length > 0 ? { alternateLocale: alternateOgLocales } : {}),
      siteName,
      url: `${baseUrl}${withLocalePrefix(`/blog/${slug}`, locale)}`,
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} | ${siteName}`,
      description: post.description,
      images: ogImages.map((img) => img.url),
    },
  };
}

function getMarkdownComponents(coverUrl?: string) {
  return {
    img: ({ src, alt, ...rest }: React.ComponentProps<'img'>) => {
      if (!src || typeof src !== 'string') return null;
      if (coverUrl && (src.trim() === coverUrl.trim() || decodeURI(src.trim()) === decodeURI(coverUrl.trim()))) {
        return null;
      }
      const optimizedSrc = buildOptimizedImageUrl(src, { width: 1280, quality: 75 });
      const hasExplicitDimensions = Boolean(rest.width && rest.height);
      if (hasExplicitDimensions) {
        return (
          <img
            {...rest}
            src={optimizedSrc}
            alt={alt || ''}
            loading="lazy"
            decoding="async"
            className="rounded-lg border border-gray-100 shadow-sm my-6 max-w-full h-auto"
          />
        );
      }
      return (
        <span className="block relative w-full aspect-video my-6 overflow-hidden rounded-lg border border-gray-100 bg-gray-50 shadow-sm">
          <img
            {...rest}
            src={optimizedSrc}
            alt={alt || ''}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain m-0"
          />
        </span>
      );
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const [post, t] = await Promise.all([getCachedPostBySlug(slug, LOCALE_CMS_MAP[locale]), getTranslations('blog')]);

  if (!post) {
    notFound();
  }

  const baseUrl = getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const localizedHome = `${baseUrl}${withLocalePrefix('/', locale)}`;
  const localizedBlog = `${baseUrl}${withLocalePrefix('/blog', locale)}`;
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('breadcrumbHome'), item: localizedHome },
      { '@type': 'ListItem', position: 2, name: t('breadcrumbBlog'), item: localizedBlog },
      { '@type': 'ListItem', position: 3, name: post.title },
    ],
  };
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description || undefined,
    image: post.coverUrl || undefined,
    url: `${baseUrl}${withLocalePrefix(`/blog/${post.slug}`, locale)}`,
    datePublished: post.publishedAt || post.createdAt,
    dateModified: post.updatedAt,
    inLanguage: LOCALE_BCP47[locale],
    author: post.author ? { '@type': 'Person', name: post.author } : undefined,
    publisher: { '@type': 'Organization', name: LOCALE_SITE_NAME[locale], url: baseUrl },
  };

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={articleLd} />
      <article className="max-w-3xl mx-auto px-4 py-12">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-8 transition-colors">
          <ArrowLeftIcon className="w-4 h-4" />
          {t('backToBlog')}
        </Link>

        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 leading-tight">{post.title}</h1>
          {post.description && <p className="mt-3 text-lg text-gray-600">{post.description}</p>}
          <div className="flex items-center gap-4 mt-4 text-sm text-gray-400">
            {post.publishedAt && (
              <span className="flex items-center gap-1">
                <CalendarIcon className="w-4 h-4" />
                {formatLongDate(post.publishedAt, locale)}
              </span>
            )}
            {post.category && (
              <span className="flex items-center gap-1">
                <TagIcon className="w-4 h-4" />
                {getCategoryLabel(post.category, locale)}
              </span>
            )}
            {post.author && <span>{post.author}</span>}
          </div>
        </header>

        {post.coverUrl && (
          <div className="relative w-full aspect-square md:aspect-video rounded-lg mb-8 border border-gray-200 overflow-hidden">
            <Image
              src={post.coverUrl}
              alt={post.title}
              fill
              preload
              fetchPriority="high"
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
        )}

        <div className="prose prose-gray max-w-none">
          {post.content ? (
            typeof post.content === 'string' ? (
              <ReactMarkdown components={getMarkdownComponents(post.coverUrl)}>
                {stripLeadingCoverImage(post.content, post.coverUrl)}
              </ReactMarkdown>
            ) : (
              <RichTextContent content={post.content} />
            )
          ) : (
            <p className="text-gray-500">{t('loading')}</p>
          )}
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="flex gap-2 mt-8 pt-8 border-t border-gray-200">
            {post.tags.map(({ tag }, i) => (
              <span
                key={i}
                className="px-3 py-1 text-xs text-gray-600 bg-gray-100 rounded-lg">
                {tag}
              </span>
            ))}
          </div>
        )}
      </article>
    </div>
  );
}

function RichTextContent({ content }: { content: unknown }) {
  if (!content || typeof content !== 'object') return null;

  const root = content as { root?: { children?: unknown[] } };
  if (!root.root?.children) return null;

  return (
    <>
      {root.root.children.map((node: unknown, i: number) => (
        <RichTextNode
          key={i}
          node={node as RichNode}
        />
      ))}
    </>
  );
}

type RichNode = {
  type?: string;
  tag?: string;
  listType?: string;
  text?: string;
  format?: number;
  fields?: { url?: string };
  children?: RichNode[];
};

function RichTextNode({ node }: { node: RichNode }) {
  if (!node) return null;

  switch (node.type) {
    case 'paragraph':
      return <p>{renderChildren(node.children)}</p>;
    case 'heading': {
      const HeadingTag = `h${node.tag || 2}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
      return <HeadingTag>{renderChildren(node.children)}</HeadingTag>;
    }
    case 'list':
      if (node.listType === 'number') {
        return <ol>{renderChildren(node.children)}</ol>;
      }
      return <ul>{renderChildren(node.children)}</ul>;
    case 'listitem':
      return <li>{renderChildren(node.children)}</li>;
    case 'quote':
      return <blockquote>{renderChildren(node.children)}</blockquote>;
    case 'horizontalrule':
      return <hr />;
    default:
      if (node.children) {
        return <>{renderChildren(node.children)}</>;
      }
      return null;
  }
}

function renderChildren(children?: RichNode[]): React.ReactNode {
  if (!children) return null;
  return children.map((child, i) => {
    if (child.type === 'text') {
      let text: React.ReactNode = child.text;
      if ((child.format ?? 0) & 1) text = <strong key={i}>{text}</strong>;
      if ((child.format ?? 0) & 2) text = <em key={i}>{text}</em>;
      if ((child.format ?? 0) & 8) text = <code key={i}>{text}</code>;
      return <span key={i}>{text}</span>;
    }
    if (child.type === 'link') {
      return (
        <a
          key={i}
          href={child.fields?.url}
          target="_blank"
          rel="noopener noreferrer">
          {renderChildren(child.children)}
        </a>
      );
    }
    return (
      <RichTextNode
        key={i}
        node={child}
      />
    );
  });
}
