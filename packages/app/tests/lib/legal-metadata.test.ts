import { describe, expect, it } from 'vitest';
import { getPrivacyMetadata, getTermsMetadata, privacyMetadata, termsMetadata } from '@/lib/legal-metadata';

describe('legal-metadata 三语法律页面元数据', () => {
  it('按 zh / en / ja 返回对应语言的服务条款与隐私政策标题及描述', () => {
    expect(getTermsMetadata('zh')).toEqual(termsMetadata);
    expect(getPrivacyMetadata('zh')).toEqual(privacyMetadata);

    expect(getTermsMetadata('en').title).toContain('Terms of Service');
    expect(getPrivacyMetadata('en').title).toContain('Privacy Policy');

    expect(getTermsMetadata('ja').title).toContain('利用規約');
    expect(getPrivacyMetadata('ja').title).toContain('プライバシーポリシー');
  });
});
