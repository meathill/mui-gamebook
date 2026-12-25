import type { Locale } from '@/i18n/config';

/** 条款与隐私页元数据：保留中文常量导出以兼容 Bing 长度测试，并支持按语言读取。 */
export const termsMetadata = {
  title: '服务条款 - 姆伊游戏书使用规范与用户权利',
  description:
    '姆伊游戏书服务条款说明使用本平台创作、发布和游玩互动小说时的权利与责任，包括账号、内容规范、知识产权和可接受的使用方式。这些约定同时约束创作者与读者，也说明平台如何处理违规内容与争议。请在注册、发布或继续使用前读完。若条款更新，继续使用即表示你接受更新后的版本。',
} as const;

export const privacyMetadata = {
  title: '隐私政策 - 姆伊游戏书如何收集与保护个人信息',
  description:
    '姆伊游戏书隐私政策说明我们如何收集、使用、存储和保护你的个人信息，包括账号资料、创作内容和浏览记录。我们只把这些信息用于提供创作、游玩和账号服务。你也可以随时联系我们，查阅、更正或删除这些数据。我们不会把你的个人信息出售给第三方，详情以本页正文为准。',
} as const;

const TERMS_METADATA: Record<Locale, { title: string; description: string }> = {
  zh: termsMetadata,
  en: {
    title: 'Terms of Service - MuiStory',
    description:
      'Read the MuiStory Terms of Service covering account responsibilities, user-generated content, AI usage rules, content moderation, intellectual property, and self-hosting terms.',
  },
  ja: {
    title: '利用規約 - MuiStory',
    description:
      'MuiStory の利用規約です。アカウント管理、ユーザー投稿コンテンツ、AI 利用ポリシー、禁止事項、知的財産権、セルフホスティング時の条件について説明します。',
  },
};

const PRIVACY_METADATA: Record<Locale, { title: string; description: string }> = {
  zh: privacyMetadata,
  en: {
    title: 'Privacy Policy - MuiStory',
    description:
      'Learn how MuiStory collects, uses, stores, and protects your account details, creative works, usage data, and cookies across our Cloudflare-hosted platform.',
  },
  ja: {
    title: 'プライバシーポリシー - MuiStory',
    description:
      'MuiStory における個人情報・アカウント情報・作成コンテンツ・Cookie の収集、利用、保護方針、およびお客様の権利について説明します。',
  },
};

export function getTermsMetadata(locale: Locale) {
  return TERMS_METADATA[locale] ?? termsMetadata;
}

export function getPrivacyMetadata(locale: Locale) {
  return PRIVACY_METADATA[locale] ?? privacyMetadata;
}
