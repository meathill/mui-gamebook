import { EyeIcon, EyeSlashIcon } from '@phosphor-icons/react/dist/ssr';
import { useTranslations } from 'next-intl';
import type { VariableDisplay } from '@roudanio/parser/src/types';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { NativeSelect } from '@/components/ui/native-select';
import { VariableFormData, ICON_OPTIONS } from './utils';

interface VariableFormProps {
  formData: VariableFormData;
  isCreating: boolean;
  sceneList: string[];
  onUpdate: (updates: Partial<VariableFormData>) => void;
  onSave: () => void;
}

export default function VariableForm({ formData, isCreating, sceneList, onUpdate, onSave }: VariableFormProps) {
  const t = useTranslations('editor.variables');
  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-900">{isCreating ? t('formCreateTitle') : t('formEditTitle')}</h3>
        {isCreating && (
          <button
            onClick={onSave}
            className="px-4 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700">
            {t('submitCreate')}
          </button>
        )}
      </div>

      {/* 变量名和显示名称 */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('nameLabel')}</label>
          <Input
            type="text"
            value={formData.name}
            onChange={(e) => onUpdate({ name: e.target.value.replace(/\s/g, '_') })}
            className="font-mono"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('displayLabel')}</label>
          <Input
            type="text"
            value={formData.label}
            onChange={(e) => onUpdate({ label: e.target.value })}
            placeholder={t('displayPlaceholder')}
          />
        </div>
      </div>

      {/* 类型和初始值 */}
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('typeLabel')}</label>
          <NativeSelect
            value={formData.valueType}
            onChange={(e) => {
              const newType = e.target.value as 'number' | 'string' | 'boolean';
              let newValue = formData.value;
              if (newType === 'boolean') newValue = 'false';
              else if (newType === 'number') newValue = '0';
              onUpdate({ valueType: newType, value: newValue });
            }}>
            <option value="number">{t('typeNumber')}</option>
            <option value="string">{t('typeString')}</option>
            <option value="boolean">{t('typeBoolean')}</option>
          </NativeSelect>
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('initialValue')}</label>
          {formData.valueType === 'boolean' ? (
            <NativeSelect
              value={formData.value}
              onChange={(e) => onUpdate({ value: e.target.value })}>
              <option value="true">true</option>
              <option value="false">false</option>
            </NativeSelect>
          ) : (
            <Input
              type={formData.valueType === 'number' ? 'number' : 'text'}
              value={formData.value}
              onChange={(e) => onUpdate({ value: e.target.value })}
            />
          )}
        </div>
      </div>

      {/* 可见性 */}
      <div className="pt-4 border-t">
        <label className="flex items-center gap-2 cursor-pointer">
          <Checkbox
            checked={formData.visible}
            onCheckedChange={(checked) => onUpdate({ visible: checked === true })}
          />
          <span className="text-sm text-gray-700">{t('visibleInGame')}</span>
          {formData.visible ? (
            <EyeIcon
              size={14}
              className="text-green-600"
            />
          ) : (
            <EyeSlashIcon
              size={14}
              className="text-gray-400"
            />
          )}
        </label>

        {formData.visible && (
          <div className="mt-4 pl-6 border-l-2 border-blue-200 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('displayMode')}</label>
                <NativeSelect
                  value={formData.display}
                  onChange={(e) => onUpdate({ display: e.target.value as VariableDisplay })}>
                  <option value="value">{t('modeValue')}</option>
                  <option value="progress">{t('modeProgress')}</option>
                  <option value="icon">{t('modeIcon')}</option>
                </NativeSelect>
              </div>
              {formData.display === 'progress' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('maxLabel')}</label>
                  <Input
                    type="number"
                    value={formData.max}
                    onChange={(e) => onUpdate({ max: e.target.value })}
                    placeholder="100"
                  />
                </div>
              )}
              {formData.display === 'icon' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('iconLabel')}</label>
                  <NativeSelect
                    value={formData.icon}
                    onChange={(e) => onUpdate({ icon: e.target.value })}>
                    {ICON_OPTIONS.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}>
                        {opt.value} {t(`icons.${opt.label}`)}
                      </option>
                    ))}
                  </NativeSelect>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 触发器 */}
      <div className="pt-4 border-t">
        <label className="flex items-center gap-2 cursor-pointer">
          <Checkbox
            checked={formData.hasTrigger}
            onCheckedChange={(checked) => onUpdate({ hasTrigger: checked === true })}
          />
          <span className="text-sm font-medium text-gray-700">{t('triggerLabel')}</span>
          <span className="text-xs text-gray-500">{t('triggerHint')}</span>
        </label>

        {formData.hasTrigger && (
          <div className="mt-4 pl-6 border-l-2 border-orange-200 grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('triggerCondition')}</label>
              <Input
                type="text"
                value={formData.triggerCondition}
                onChange={(e) => onUpdate({ triggerCondition: e.target.value })}
                placeholder={t('triggerConditionPlaceholder')}
                className="font-mono"
              />
              <p className="text-xs text-gray-500 mt-1">{t('triggerConditionHelp')}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('triggerScene')}</label>
              <NativeSelect
                value={formData.triggerScene}
                onChange={(e) => onUpdate({ triggerScene: e.target.value })}>
                <option value="">{t('selectScene')}</option>
                {sceneList.map((sceneId) => (
                  <option
                    key={sceneId}
                    value={sceneId}>
                    {sceneId}
                  </option>
                ))}
              </NativeSelect>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
