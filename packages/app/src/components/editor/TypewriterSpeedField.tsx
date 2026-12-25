import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Input } from '@/components/ui/input';

const DEFAULT_TYPEWRITER_SPEED = 40;
const MIN_TYPEWRITER_SPEED = 10;
const MAX_TYPEWRITER_SPEED = 200;

interface Props {
  value?: number;
  onChange: (value: number) => void;
}

export default function TypewriterSpeedField({ value, onChange }: Props) {
  const t = useTranslations('editor.settings.playback');
  const committedValue = getCommittedValue(value);
  const [rawValue, setRawValue] = useState(String(committedValue));
  const lastCommittedValue = useRef(committedValue);
  const isEditing = useRef(false);

  useEffect(() => {
    lastCommittedValue.current = committedValue;
    if (!isEditing.current) {
      setRawValue(String(committedValue));
    }
  }, [committedValue]);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const nextRawValue = event.target.value;
    setRawValue(nextRawValue);

    const nextValue = parseValue(nextRawValue);
    if (nextValue !== null && nextValue >= MIN_TYPEWRITER_SPEED && nextValue <= MAX_TYPEWRITER_SPEED) {
      lastCommittedValue.current = nextValue;
      onChange(nextValue);
    }
  }

  function handleBlur() {
    isEditing.current = false;
    const parsedValue = parseValue(rawValue);
    const nextValue =
      parsedValue === null
        ? lastCommittedValue.current
        : Math.min(MAX_TYPEWRITER_SPEED, Math.max(MIN_TYPEWRITER_SPEED, parsedValue));

    setRawValue(String(nextValue));
    if (nextValue !== lastCommittedValue.current) {
      lastCommittedValue.current = nextValue;
      onChange(nextValue);
    }
  }

  return (
    <Input
      type="number"
      aria-label={t('typewriterSpeed')}
      min={MIN_TYPEWRITER_SPEED}
      max={MAX_TYPEWRITER_SPEED}
      step={5}
      value={rawValue}
      onFocus={() => {
        isEditing.current = true;
      }}
      onChange={handleChange}
      onBlur={handleBlur}
      className="block"
    />
  );
}

function getCommittedValue(value: number | undefined): number {
  return Number.isFinite(value) ? (value as number) : DEFAULT_TYPEWRITER_SPEED;
}

function parseValue(rawValue: string): number | null {
  if (rawValue.trim() === '') return null;

  const value = Number(rawValue);
  return Number.isFinite(value) ? value : null;
}
