'use client';

import { useTranslations } from 'next-intl';
import type { AICharacter } from '@roudanio/parser';
import type { DslDraft } from '@/lib/editor/dsl-tools/types';
import { Checkbox } from '@/components/ui/checkbox';
import { SelectField, TextField } from './fields';
import LogicField from './logic-field';

export interface DslFieldsProps {
  draft: DslDraft;
  onChange: (update: Partial<DslDraft>) => void;
  scenes: string[];
  variables: string[];
  characters: Record<string, AICharacter>;
}

export default function ContentFields({ draft, onChange, scenes, variables, characters }: DslFieldsProps) {
  const t = useTranslations('editor.dslTools.content');
  const isRoute = draft.kind === 'choice' || draft.kind === 'redirect';
  return (
    <>
      {draft.kind === 'scene' && (
        <TextField
          label={t('sceneName')}
          value={draft.name}
          onChange={(name) => onChange({ name })}
          required
          hint={t('sceneNameHint')}
        />
      )}
      {draft.kind === 'choice' && draft.sourceScene !== undefined && (
        <SceneField
          scenes={scenes}
          field="sourceScene"
          value={draft.sourceScene}
          onChange={(sourceScene) => onChange({ sourceScene })}
        />
      )}
      {draft.kind === 'choice' && (
        <TextField
          label={t('choiceText')}
          value={draft.text}
          onChange={(text) => onChange({ text })}
          required
          placeholder={t('choiceTextPlaceholder')}
        />
      )}
      {isRoute && (
        <>
          <div className="space-y-2">
            {draft.createTarget ? (
              <TextField
                label={t('newSceneName')}
                value={draft.target}
                required
                placeholder={t('newSceneNamePlaceholder')}
                onChange={(target) => onChange({ target })}
              />
            ) : (
              <SceneField
                scenes={scenes}
                field="targetScene"
                value={draft.target}
                onChange={(target) => onChange({ target })}
              />
            )}
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <Checkbox
                checked={draft.createTarget}
                onCheckedChange={(checked) => onChange({ createTarget: checked === true, target: '' })}
              />
              {t('createTarget')}
            </label>
          </div>
          {draft.kind === 'redirect' && <p className="text-sm leading-6 text-gray-500">{t('redirectHint')}</p>}
          <details
            className="rounded-md border border-gray-200 p-3"
            open={draft.condition || draft.stateChange ? true : undefined}>
            <summary className="cursor-pointer text-sm font-medium text-gray-700">{t('logicSummary')}</summary>
            <div className="mt-4 space-y-5">
              <LogicField
                label={t('conditionLabel')}
                value={draft.condition}
                variables={variables}
                onChange={(condition) => onChange({ condition })}
              />
              <LogicField
                label={t('stateChangeLabel')}
                value={draft.stateChange}
                mode="statements"
                variables={variables}
                onChange={(stateChange) => onChange({ stateChange })}
              />
            </div>
          </details>
        </>
      )}
      {draft.kind === 'dialogue' && (
        <>
          <SelectField
            label={t('speaker')}
            value={draft.speaker}
            onChange={(speaker) => onChange({ speaker })}
            required>
            <option value="">{t('selectCharacter')}</option>
            {Object.entries(characters).map(([id, character]) => (
              <option
                key={id}
                value={id}>
                {character.name} ({id})
              </option>
            ))}
          </SelectField>
          {!Object.keys(characters).length && <p className="text-sm text-gray-500">{t('noCharactersHint')}</p>}
          <TextField
            label={t('dialogueLine')}
            value={draft.text}
            onChange={(text) => onChange({ text })}
            required
          />
          <TextField
            label={t('emotion')}
            value={draft.emotion}
            onChange={(emotion) => onChange({ emotion })}
            placeholder={t('emotionPlaceholder')}
          />
        </>
      )}
      {draft.kind === 'variable' && (
        <>
          <SelectField
            label={t('variable')}
            value={draft.variable}
            onChange={(variable) => onChange({ variable })}
            required>
            <option value="">{t('selectVariable')}</option>
            {variables.map((name) => (
              <option
                key={name}
                value={name}>
                {name}
              </option>
            ))}
          </SelectField>
          <p className="text-sm text-gray-500">
            {t('variableHint')}
            {!variables.length && ` ${t('noVariablesHint')}`}
          </p>
        </>
      )}
      {draft.kind === 'conditional' && (
        <>
          <LogicField
            label={t('showCondition')}
            value={draft.condition}
            variables={variables}
            onChange={(condition) => onChange({ condition })}
            required
          />
          <TextField
            label={t('thenText')}
            value={draft.thenText}
            onChange={(thenText) => onChange({ thenText })}
            multiline
            hint={t('thenTextHint')}
          />
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <Checkbox
              checked={draft.hasElse}
              onCheckedChange={(checked) => onChange({ hasElse: checked === true })}
            />
            {t('hasElse')}
          </label>
          {draft.hasElse && (
            <TextField
              label={t('elseText')}
              value={draft.elseText}
              onChange={(elseText) => onChange({ elseText })}
              multiline
            />
          )}
        </>
      )}
    </>
  );
}

function SceneField({
  scenes,
  field,
  value,
  onChange,
}: {
  scenes: string[];
  field: 'sourceScene' | 'targetScene';
  value: string;
  onChange: (scene: string) => void;
}) {
  const t = useTranslations('editor.dslTools.content');
  return (
    <SelectField
      label={t(field)}
      value={value}
      onChange={onChange}
      required>
      <option
        value=""
        disabled>
        {scenes.length ? t(field === 'sourceScene' ? 'selectSource' : 'selectTarget') : t('noScenes')}
      </option>
      {value && !scenes.includes(value) && (
        <option
          value={value}
          disabled>
          {t('missingScene', { name: value })}
        </option>
      )}
      {Array.from(new Set(scenes), (name) => (
        <option
          key={name}
          value={name}>
          {name}
        </option>
      ))}
    </SelectField>
  );
}
