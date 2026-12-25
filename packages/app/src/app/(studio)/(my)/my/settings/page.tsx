'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { NativeSelect } from '@/components/ui/native-select';
import { isSupportedLocale, withLocalePrefix } from '@/i18n/config';
import { AI_PROVIDER_LABELS } from '@/lib/editor/useAiPermissions';

interface TextModelPreset {
  value: string;
  label: string;
  description?: string;
}

interface ModalityPreference {
  provider: string;
  model: string;
}

interface AiSettingsResponse {
  isPaid: boolean;
  preference: ModalityPreference | null;
  preferences: Record<'text' | 'image' | 'tts' | 'video', ModalityPreference | null>;
  providers: string[];
  services: { image: boolean; tts: boolean; music: boolean; video: boolean };
  systemDefaultProvider: string;
  systemDefaultModel: string;
  systemDefaults: Record<'text' | 'image' | 'tts' | 'video', ModalityPreference>;
  presets: Record<string, TextModelPreset[]>;
  modalityPresets: {
    image: Record<string, TextModelPreset[]>;
    tts: Record<string, TextModelPreset[]>;
    video: Record<string, TextModelPreset[]>;
  };
  modalityProviders: Record<string, string[]>;
}

type Modality = 'text' | 'image' | 'tts' | 'video';

const PROVIDER_HINT_KEYS = ['openai', 'google', 'mimo', 'anthropic', 'opencode'] as const;

function ModalitySection({
  modality,
  data,
  locked,
  lockedReason,
}: {
  modality: Modality;
  data: AiSettingsResponse;
  locked: boolean;
  lockedReason?: string;
}) {
  const t = useTranslations('my.settings');
  const queryClient = useQueryClient();
  const sysDefault = data.systemDefaults[modality];
  const saved = data.preferences[modality];
  const providerOptions = modality === 'text' ? data.providers : (data.modalityProviders[modality] ?? []);
  const presetsByProvider =
    modality === 'text' ? data.presets : (data.modalityPresets[modality] ?? ({} as Record<string, TextModelPreset[]>));

  const [provider, setProvider] = useState(saved?.provider ?? sysDefault.provider);
  const [model, setModel] = useState(saved?.model ?? sysDefault.model);
  const [customMode, setCustomMode] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    const p = saved?.provider ?? sysDefault.provider;
    const m = saved?.model ?? sysDefault.model;
    setProvider(p);
    setModel(m);
    setCustomMode(!(presetsByProvider[p] ?? []).some((item) => item.value === m));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [saved?.provider, saved?.model, sysDefault.provider, sysDefault.model]);

  const presetOptions = useMemo(() => presetsByProvider[provider] ?? [], [presetsByProvider, provider]);
  const isCustomValue = useMemo(
    () => (model ? !presetOptions.some((item) => item.value === model) : presetOptions.length === 0),
    [model, presetOptions],
  );
  const showCustomInput = customMode || isCustomValue;

  useEffect(() => {
    if (isCustomValue) setCustomMode(true);
  }, [isCustomValue]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch('/api/user/ai-settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ modality, provider, model: model.trim() }),
      });
      const payload = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) throw new Error(payload?.error || t('saveError'));
      return payload;
    },
    onSuccess: () => {
      setSaveError(null);
      void queryClient.invalidateQueries({ queryKey: ['user', 'ai-settings'] });
      void queryClient.invalidateQueries({ queryKey: ['cms-config'] });
    },
    onError: (e: Error) => setSaveError(e.message),
  });

  const resetMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch('/api/user/ai-settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ modality, provider: null }),
      });
      if (!res.ok) throw new Error(t('resetError'));
    },
    onSuccess: () => {
      setSaveError(null);
      void queryClient.invalidateQueries({ queryKey: ['user', 'ai-settings'] });
      void queryClient.invalidateQueries({ queryKey: ['cms-config'] });
    },
    onError: (e: Error) => setSaveError(e.message),
  });

  if (locked) {
    return (
      <section className="bg-white rounded-lg shadow p-6">
        <h2 className="text-base font-semibold text-gray-900 mb-1">{t(`modalities.${modality}.title`)}</h2>
        <p className="text-sm text-gray-500 mb-4">
          {lockedReason ??
            t('lockedReasonDefault', {
              hint: t(`modalities.${modality}.lockedHint`),
              model: sysDefault.model,
            })}
        </p>
        <div className="grid gap-3 text-sm text-gray-600">
          <label className="block">
            <span className="block text-xs font-medium text-gray-500 mb-1">{t('providerLocked')}</span>
            <Input
              disabled
              value={(AI_PROVIDER_LABELS as Record<string, string>)[sysDefault.provider] ?? sysDefault.provider}
              className="bg-gray-100 text-gray-500"
            />
          </label>
          <label className="block">
            <span className="block text-xs font-medium text-gray-500 mb-1">{t('modelLocked')}</span>
            <Input
              disabled
              value={sysDefault.model}
              className="bg-gray-100 text-gray-500"
            />
          </label>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white rounded-lg shadow p-6">
      <h2 className="text-base font-semibold text-gray-900 mb-1">{t(`modalities.${modality}.title`)}</h2>
      <p className="text-sm text-gray-500 mb-5">{t(`modalities.${modality}.hint`)}</p>

      <div className="space-y-5">
        <div>
          <span className="block text-sm font-medium text-gray-700 mb-2">{t('provider')}</span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {providerOptions.map((item) => {
              const hint = PROVIDER_HINT_KEYS.includes(item as (typeof PROVIDER_HINT_KEYS)[number])
                ? t(`providerHints.${item}`)
                : '';
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setProvider(item);
                    const presets = presetsByProvider[item] ?? [];
                    setModel(presets[0]?.value ?? '');
                    setCustomMode(presets.length === 0);
                    setSaveError(null);
                  }}
                  className={`rounded-lg border px-3 py-2.5 text-left transition-colors ${
                    provider === item
                      ? 'border-blue-500 bg-blue-50 text-blue-800'
                      : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                  }`}>
                  <span className="block text-sm font-medium">
                    {(AI_PROVIDER_LABELS as Record<string, string>)[item] ?? item}
                  </span>
                  <span className="block text-xs text-gray-500 mt-0.5">{hint}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <Label
            htmlFor={`ai-model-${modality}`}
            className="mb-1 text-gray-700">
            {t('model')}
          </Label>
          {presetOptions.length > 0 ? (
            <NativeSelect
              id={`ai-model-${modality}`}
              value={showCustomInput ? '__custom__' : model}
              onChange={(e) => {
                if (e.target.value === '__custom__') {
                  setCustomMode(true);
                  return;
                }
                setCustomMode(false);
                setModel(e.target.value);
                setSaveError(null);
              }}>
              {presetOptions.map((item) => (
                <option
                  key={item.value}
                  value={item.value}>
                  {item.label}
                </option>
              ))}
              <option value="__custom__">{t('customOption')}</option>
            </NativeSelect>
          ) : (
            <p className="text-xs text-gray-500 mb-1">{t('noPresets')}</p>
          )}
          {showCustomInput && (
            <Input
              value={model}
              onChange={(e) => {
                setModel(e.target.value);
                setSaveError(null);
              }}
              placeholder={t('customPlaceholder')}
              className="mt-2 font-mono"
            />
          )}
          <p className="text-xs text-gray-500 mt-1">{t('modelHint')}</p>
        </div>

        {saveError && <p className="text-sm text-red-600">{saveError}</p>}
        {saveMutation.isSuccess && !saveError && <p className="text-sm text-green-700">{t('savedHint')}</p>}

        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={saveMutation.isPending || !provider || !model.trim()}
            onClick={() => saveMutation.mutate()}
            className="rounded-md bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
            {saveMutation.isPending ? t('saving') : t('save')}
          </button>
          {saved && (
            <button
              type="button"
              disabled={resetMutation.isPending}
              onClick={() => resetMutation.mutate()}
              className="rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50">
              {t('resetDefault')}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default function SettingsPage() {
  const t = useTranslations('my.settings');
  const rawLocale = useLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : 'zh';
  const { data, isLoading, error } = useQuery<AiSettingsResponse>({
    queryKey: ['user', 'ai-settings'],
    queryFn: async () => {
      const res = await fetch('/api/user/ai-settings');
      if (!res.ok) throw new Error(t('fetchError'));
      return res.json();
    },
  });

  if (isLoading) {
    return <div className="flex items-center justify-center h-64 text-gray-500">{t('loading')}</div>;
  }
  if (error || !data) {
    return <div className="bg-red-50 text-red-600 p-4 rounded-lg">{t('loadError')}</div>;
  }

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">{t('title')}</h1>
        <p className="text-gray-500 mt-1">{t('subtitle')}</p>
      </header>

      {!data.isPaid && (
        <section className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
          <p className="text-sm text-amber-800 font-medium">{t('freeNoticeTitle')}</p>
          <p className="text-sm text-amber-700 mt-1">
            {t('freeNoticeDesc')}
            <Link
              href={withLocalePrefix('/pricing', locale)}
              className="ml-1 font-medium text-orange-600 hover:underline">
              {t('viewPlans')}
            </Link>
          </p>
        </section>
      )}

      <div className="space-y-6">
        <ModalitySection
          modality="text"
          data={data}
          locked={!data.isPaid}
        />
        <ModalitySection
          modality="image"
          data={data}
          locked={!data.isPaid || !data.services.image}
          lockedReason={!data.services.image ? t('lockedImage') : undefined}
        />
        <ModalitySection
          modality="tts"
          data={data}
          locked={!data.isPaid || !data.services.tts}
          lockedReason={!data.services.tts ? t('lockedTts') : undefined}
        />
        <ModalitySection
          modality="video"
          data={data}
          locked={!data.isPaid || !data.services.video}
          lockedReason={!data.services.video ? t('lockedVideo') : undefined}
        />
      </div>
    </div>
  );
}
