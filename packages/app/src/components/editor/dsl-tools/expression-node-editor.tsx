'use client';

import { useTranslations } from 'next-intl';
import { type BinaryOp, type ExprNode } from '@roudanio/parser';
import { Input } from '@/components/ui/input';
import { NativeSelect } from '@/components/ui/native-select';

const OPERATORS: Array<[BinaryOp, string]> = [
  ['and', 'and'],
  ['or', 'or'],
  ['==', 'eq'],
  ['!=', 'neq'],
  ['>', 'gt'],
  ['>=', 'gte'],
  ['<', 'lt'],
  ['<=', 'lte'],
  ['+', 'add'],
  ['-', 'sub'],
  ['*', 'mul'],
  ['/', 'div'],
  ['%', 'mod'],
];

export function defaultExpression(kind: string, variables: string[]): ExprNode {
  switch (kind) {
    case 'identifier':
      return { type: 'identifier', name: variables[0] ?? '' };
    case 'string':
      return { type: 'string', value: '' };
    case 'boolean':
      return { type: 'boolean', value: true };
    case 'not':
      return { type: 'unary', op: '!', operand: { type: 'boolean', value: true } };
    case 'negative':
      return { type: 'unary', op: '-', operand: { type: 'number', value: 1 } };
    case 'binary':
      return {
        type: 'binary',
        op: '==',
        left: variables.length ? { type: 'identifier', name: variables[0] } : { type: 'number', value: 0 },
        right: { type: 'number', value: 0 },
      };
    default:
      return { type: 'number', value: 0 };
  }
}

export default function ExpressionNodeEditor({
  node,
  onChange,
  variables,
  label,
  depth = 0,
}: {
  node: ExprNode;
  onChange: (node: ExprNode) => void;
  variables: string[];
  label?: string;
  depth?: number;
}) {
  const t = useTranslations('editor.dslTools.expression');
  const displayLabel = label ?? t('defaultLabel');
  const kind = node.type === 'unary' ? (node.op === '!' ? 'not' : 'negative') : node.type;
  return (
    <fieldset className="min-w-0 space-y-2 rounded-md border border-gray-200 p-3">
      <legend className="px-1 text-xs text-gray-500">{displayLabel}</legend>
      <div className="flex flex-wrap items-start gap-2">
        <NativeSelect
          aria-label={t('typeAria', { label: displayLabel })}
          wrapperClassName="sm:w-36"
          value={kind}
          onChange={(event) => onChange(defaultExpression(event.target.value, variables))}>
          <option value="identifier">{t('types.identifier')}</option>
          <option value="number">{t('types.number')}</option>
          <option value="string">{t('types.string')}</option>
          <option value="boolean">{t('types.boolean')}</option>
          <option
            value="binary"
            disabled={depth >= 24}>
            {t('types.binary')}
          </option>
          <option
            value="not"
            disabled={depth >= 24}>
            {t('types.not')}
          </option>
          <option
            value="negative"
            disabled={depth >= 24}>
            {t('types.negative')}
          </option>
        </NativeSelect>
        {node.type === 'identifier' && (
          <NativeSelect
            aria-label={t('variableAria', { label: displayLabel })}
            wrapperClassName="sm:flex-1"
            value={node.name}
            required
            onChange={(event) => onChange({ ...node, name: event.target.value })}>
            <option value="">{t('selectVariable')}</option>
            {node.name && !variables.includes(node.name) && (
              <option value={node.name}>{t('undefinedVar', { name: node.name })}</option>
            )}
            {variables.map((name) => (
              <option
                key={name}
                value={name}>
                {name}
              </option>
            ))}
          </NativeSelect>
        )}
        {node.type === 'number' && (
          <Input
            aria-label={t('numberAria', { label: displayLabel })}
            className="sm:flex-1"
            type="number"
            step="any"
            required
            value={Number.isFinite(node.value) ? node.value : ''}
            onChange={(event) => onChange({ ...node, value: event.target.valueAsNumber })}
          />
        )}
        {node.type === 'string' && (
          <Input
            aria-label={t('textAria', { label: displayLabel })}
            className="sm:flex-1"
            value={node.value}
            onChange={(event) => onChange({ ...node, value: event.target.value })}
          />
        )}
        {node.type === 'boolean' && (
          <NativeSelect
            aria-label={t('booleanAria', { label: displayLabel })}
            wrapperClassName="sm:flex-1"
            value={String(node.value)}
            onChange={(event) => onChange({ ...node, value: event.target.value === 'true' })}>
            <option value="true">{t('boolTrue')}</option>
            <option value="false">{t('boolFalse')}</option>
          </NativeSelect>
        )}
        {node.type === 'binary' && (
          <NativeSelect
            aria-label={t('operatorAria', { label: displayLabel })}
            wrapperClassName="sm:flex-1"
            value={node.op}
            onChange={(event) => onChange({ ...node, op: event.target.value as BinaryOp })}>
            {OPERATORS.map(([value, key]) => (
              <option
                key={value}
                value={value}>
                {t(`ops.${key}`)}
              </option>
            ))}
          </NativeSelect>
        )}
      </div>
      {node.type === 'unary' && (
        <ExpressionNodeEditor
          node={node.operand}
          variables={variables}
          label={t('operandLabel')}
          depth={depth + 1}
          onChange={(operand) => onChange({ ...node, operand })}
        />
      )}
      {node.type === 'binary' && (
        <div className="grid min-w-0 gap-2">
          <ExpressionNodeEditor
            node={node.left}
            variables={variables}
            label={node.op === 'and' || node.op === 'or' ? t('condLeft') : t('leftLabel')}
            depth={depth + 1}
            onChange={(left) => onChange({ ...node, left })}
          />
          <ExpressionNodeEditor
            node={node.right}
            variables={variables}
            label={node.op === 'and' || node.op === 'or' ? t('condRight') : t('rightLabel')}
            depth={depth + 1}
            onChange={(right) => onChange({ ...node, right })}
          />
        </div>
      )}
    </fieldset>
  );
}
