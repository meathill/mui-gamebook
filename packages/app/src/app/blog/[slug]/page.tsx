import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { ArrowLeftIcon, CalendarIcon, TagIcon } from '@phosphor-icons/react/dist/ssr';
import { getPostBySlug, getCategoryLabel, stripLeadingCoverImage } from '@/lib/blog';
import { formatLongDate, getPublicSiteUrl } from '@mui-gamebook/site-common/utils';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { buildOptimizedImageUrl } from '../../../../image-loader';

export const revalidate = 86400;
export const dynamicParams = true;

export async function generateStaticParams() {
  try {
    const { getPublishedPosts } = await import('@/lib/blog');
    const { docs } = await getPublishedPosts({ limit: 100 });
    return docs.map((post) => ({ slug: post.slug }));
  } catch {
    return [];
  }
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  const baseUrl = getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

  if (!post) return { title: '文章未找到' };

  const ogImages = post.coverUrl
    ? [
        {
          url: post.coverUrl.startsWith('http') ? post.coverUrl : `${baseUrl}${post.coverUrl}`,
          width: 1200,
          height: 630,
          alt: `${post.title} 封面`,
        },
      ]
    : [
        {
          url: `${baseUrl}/hero-bg.png`,
          width: 1200,
          height: 630,
          alt: `${post.title} - 姆伊游戏书`,
        },
      ];

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: `${post.title} | 姆伊游戏书`,
      description: post.description,
      type: 'article',
      siteName: '姆伊游戏书',
      url: `${baseUrl}/blog/${slug}`,
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} | 姆伊游戏书`,
      description: post.description,
      images: ogImages.map((img) => img.url),
    },
  };
}

function getMarkdownComponents(coverUrl?: string) {
  return {
    img: ({ src, alt, ...rest }: React.ComponentProps<'img'>) => {
      if (!src || typeof src !== 'string') return null;
      // 避免正文中重复渲染与顶部封面大图一致的图片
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
      // Markdown 内 <img> 常位于 <p> 中，用 inline-block span 占位固定宽高比，避免懒加载撑开正文 CLS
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
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const baseUrl = getPublicSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  // 博客文章结构化数据：面包屑 + Article（issue #14）
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '首页', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: '博客', item: `${baseUrl}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title },
    ],
  };
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description || undefined,
    image: post.coverUrl || undefined,
    url: `${baseUrl}/blog/${post.slug}`,
    datePublished: post.publishedAt || post.createdAt,
    dateModified: post.updatedAt,
    inLanguage: 'zh-CN',
    author: post.author ? { '@type': 'Person', name: post.author } : undefined,
    publisher: { '@type': 'Organization', name: '姆伊游戏书', url: baseUrl },
  };

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={articleLd} />
      <article className="max-w-3xl mx-auto px-4 py-12">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-8 transition-colors">
          <ArrowLeftIcon className="w-4 h-4" />
          返回博客
        </Link>

        {/* Article header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 leading-tight">{post.title}</h1>
          {post.description && <p className="mt-3 text-lg text-gray-600">{post.description}</p>}
          <div className="flex items-center gap-4 mt-4 text-sm text-gray-400">
            {post.publishedAt && (
              <span className="flex items-center gap-1">
                <CalendarIcon className="w-4 h-4" />
                {formatLongDate(post.publishedAt)}
              </span>
            )}
            {post.category && (
              <span className="flex items-center gap-1">
                <TagIcon className="w-4 h-4" />
                {getCategoryLabel(post.category)}
              </span>
            )}
            {post.author && <span>{post.author}</span>}
          </div>
        </header>

        {/* Cover image */}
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

        {/* Content */}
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
            <p className="text-gray-500">文章内容加载中...</p>
          )}
        </div>

        {/* Tags */}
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

/**
 * Simple Lexical rich text renderer.
 * Payload stores content as Lexical JSON. This is a basic renderer
 * that handles common node types. For production, consider using
 * @payloadcms/richtext-lexical/react for full support.
 */
function RichTextContent({ content }: { content: unknown }) {
  if (!content || typeof content !== 'object') return null;

  const root = content as { root?: { children?: unknown[] } };
  if (!root.root?.children) return null;

  return (
    <>
      {root.root.children.map((node: any, i: number) => (
        <RichTextNode
          key={i}
          node={node}
        />
      ))}
    </>
  );
}

function RichTextNode({ node }: { node: any }) {
  if (!node) return null;

  switch (node.type) {
    case 'paragraph':
      return <p>{renderChildren(node.children)}</p>;
    case 'heading':
      const TagIcon = `h${node.tag || 2}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
      return <TagIcon>{renderChildren(node.children)}</TagIcon>;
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

function renderChildren(children: any[]): React.ReactNode {
  if (!children) return null;
  return children.map((child: any, i: number) => {
    if (child.type === 'text') {
      let text: React.ReactNode = child.text;
      if (child.format & 1) text = <strong key={i}>{text}</strong>;
      if (child.format & 2) text = <em key={i}>{text}</em>;
      if (child.format & 8) text = <code key={i}>{text}</code>;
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
