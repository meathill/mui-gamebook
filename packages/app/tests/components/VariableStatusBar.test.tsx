import { fireEvent, render, screen, within } from '@testing-library/react';
import type { VariableMeta } from '@roudanio/parser/src/types';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it } from 'vitest';
import VariableStatusBar from '@/components/game-player/VariableStatusBar';
import messages from '../../src/i18n/messages/zh.json';

function renderWithIntl(ui: React.ReactElement) {
  return render(
    <NextIntlClientProvider
      messages={messages}
      locale="zh">
      {ui}
    </NextIntlClientProvider>,
  );
}

const sampleVariables: { key: string; meta: VariableMeta }[] = [
  { key: 'affection', meta: { value: 60, visible: true, display: 'progress', max: 100, label: '陆沉渊的深情' } },
  { key: 'folder', meta: { value: true, visible: true, display: 'icon', icon: '📁', label: '机密档案' } },
  { key: 'gold', meta: { value: 25, visible: true, display: 'value', label: '金币' } },
];

describe('VariableStatusBar', () => {
  it('变量列表为空时不渲染任何内容', () => {
    const { container } = renderWithIntl(
      <VariableStatusBar
        variables={[]}
        runtimeState={{}}
      />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('移动端默认折叠为单行状态入口，点击展开完整变量后再点击收起', () => {
    renderWithIntl(
      <VariableStatusBar
        variables={sampleVariables}
        runtimeState={{ affection: 60, folder: true, gold: 25 }}
      />,
    );

    const toggleButton = screen.getByRole('button', { name: /状态（3）/ });
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    const panelId = toggleButton.getAttribute('aria-controls');
    expect(panelId).toBeTruthy();
    expect(document.getElementById(panelId as string)).toBeNull();

    // 展开后应通过 aria-controls 找到单列展开面板，并展示所有变量（进度/图标/数值）
    fireEvent.click(toggleButton);
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
    const panel = document.getElementById(panelId as string);
    expect(panel).not.toBeNull();

    const scoped = within(panel as HTMLElement);
    expect(scoped.getByText('陆沉渊的深情')).toBeInTheDocument();
    expect(scoped.getByText('60/100')).toBeInTheDocument();
    expect(scoped.getByText('📁')).toBeInTheDocument();
    expect(scoped.getByText('机密档案')).toBeInTheDocument();
    expect(scoped.getByText('25')).toBeInTheDocument();

    // 再次点击收起
    fireEvent.click(toggleButton);
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    expect(document.getElementById(panelId as string)).toBeNull();
  });
});
