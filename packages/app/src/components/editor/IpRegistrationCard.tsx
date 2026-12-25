'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowSquareOutIcon, ShieldIcon, SpinnerIcon } from '@phosphor-icons/react/dist/ssr';
import { useDialog } from '@/components/Dialog';

interface IpStatus {
  registered: boolean;
  ipId?: string;
  txHash?: string;
  tokenId?: string;
  registeredAt?: string;
  explorerUrl?: string;
}

interface IpRegistrationCardProps {
  gameId: string;
}

/**
 * Story Protocol IP 版权注册卡片
 */
export default function IpRegistrationCard({ gameId }: IpRegistrationCardProps) {
  const t = useTranslations('editor.ip');
  const [ipStatus, setIpStatus] = useState<IpStatus | null>(null);
  const [registeringIp, setRegisteringIp] = useState(false);
  const [loadingIpStatus, setLoadingIpStatus] = useState(true);
  const dialog = useDialog();

  useEffect(() => {
    async function fetchIpStatus() {
      try {
        const res = await fetch(`/api/cms/games/${gameId}/register-ip`);
        if (res.ok) {
          const data = (await res.json()) as IpStatus;
          setIpStatus(data);
        }
      } catch (e) {
        console.error('获取 IP 状态失败:', e);
      } finally {
        setLoadingIpStatus(false);
      }
    }
    fetchIpStatus();
  }, [gameId]);

  async function handleRegisterIp() {
    const confirmed = await dialog.confirm(t('confirmMessage'));
    if (!confirmed) return;

    setRegisteringIp(true);
    try {
      const res = await fetch(`/api/cms/games/${gameId}/register-ip`, { method: 'POST' });
      const data = (await res.json()) as {
        success?: boolean;
        ipId?: string;
        explorerUrl?: string;
        error?: string;
      };
      if (res.ok && data.success) {
        await dialog.success(t('successMessage'));
        setIpStatus({ registered: true, ipId: data.ipId, explorerUrl: data.explorerUrl });
      } else {
        await dialog.error(data.error || t('failed'));
      }
    } catch (e) {
      await dialog.error(t('failedWithError', { error: (e as Error).message }));
    } finally {
      setRegisteringIp(false);
    }
  }

  return (
    <div className="p-4 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
      <h3 className="text-sm font-medium text-purple-900 mb-2 flex items-center gap-2">
        <ShieldIcon size={16} />
        {t('heading')}
      </h3>
      {loadingIpStatus ? (
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <SpinnerIcon
            size={14}
            className="animate-spin"
          />
          {t('loading')}
        </div>
      ) : ipStatus?.registered ? (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
              {t('registered')}
            </span>
          </div>
          <p className="text-xs text-gray-600 break-all">{t('ipId', { ipId: ipStatus.ipId ?? '' })}</p>
          <a
            href={ipStatus.explorerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-purple-600 hover:text-purple-800">
            {t('viewExplorer')} <ArrowSquareOutIcon size={12} />
          </a>
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-xs text-gray-600">{t('description')}</p>
          <button
            onClick={handleRegisterIp}
            disabled={registeringIp}
            className="w-full py-2 bg-purple-600 text-white rounded text-sm font-medium hover:bg-purple-700 disabled:opacity-50 flex justify-center items-center gap-2">
            {registeringIp ? (
              <>
                <SpinnerIcon
                  size={14}
                  className="animate-spin"
                />
                {t('registering')}
              </>
            ) : (
              <>
                <ShieldIcon size={14} />
                {t('registerButton')}
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
