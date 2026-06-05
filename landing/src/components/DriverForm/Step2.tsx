'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { Step2Data, EquipmentOption } from '@/types/form';
import { cn } from '@/lib/utils';

const EQUIPMENT_OPTIONS: EquipmentOption[] = [
  '1/2 Ton Pickup',
  '3/4 Ton Pickup',
  '1 Ton Pickup',
  'Flatbed Trailer',
  'Gooseneck Trailer',
  'Hotshot Trailer (40ft)',
];

const EXPERIENCE_OPTIONS = [
  'Less than 1 year',
  '1–2 years',
  '3–5 years',
  '5–10 years',
  '10+ years',
];

interface Props {
  defaultValues: Partial<Step2Data>;
  onNext: (data: Step2Data) => void;
  onBack: () => void;
}

export default function Step2({ defaultValues, onNext, onBack }: Props) {
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentOption | ''>(
    defaultValues.equipmentType ?? ''
  );

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<Step2Data>({
    defaultValues: {
      ...defaultValues,
      equipmentType: defaultValues.equipmentType,
    },
  });

  const selectEquipment = (eq: EquipmentOption) => {
    setSelectedEquipment(eq);
    setValue('equipmentType', eq, { shouldValidate: true });
  };

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6">
      {/* Equipment type */}
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-3">
          Equipment Type
        </label>
        <input
          type="hidden"
          {...register('equipmentType', { required: 'Select your equipment type' })}
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {EQUIPMENT_OPTIONS.map((eq) => (
            <button
              key={eq}
              type="button"
              onClick={() => selectEquipment(eq)}
              className={cn(
                'px-3 py-3 rounded-xl text-sm font-medium text-left transition-all duration-200 border',
                selectedEquipment === eq
                  ? 'border-accent-blue/60 bg-accent-blue/10 text-white shadow-[0_0_12px_rgba(0,212,255,0.2)]'
                  : 'border-white/[0.08] bg-white/[0.03] text-text-secondary hover:border-white/20 hover:text-white'
              )}
            >
              {eq}
            </button>
          ))}
        </div>
        {errors.equipmentType && (
          <p className="mt-1.5 text-xs text-red-400">{errors.equipmentType.message}</p>
        )}
      </div>

      {/* Years experience */}
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">
          Hot Shot Experience
        </label>
        <select
          {...register('yearsExperience', { required: 'Required' })}
          className={cn(
            'form-input appearance-none',
            errors.yearsExperience && 'form-input-error'
          )}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='rgba(255,255,255,0.4)' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 1rem center',
            backgroundSize: '1.2em',
          }}
        >
          <option value="" disabled>
            Select experience
          </option>
          {EXPERIENCE_OPTIONS.map((opt) => (
            <option key={opt} value={opt} style={{ background: '#12121a' }}>
              {opt}
            </option>
          ))}
        </select>
        {errors.yearsExperience && (
          <p className="mt-1.5 text-xs text-red-400">{errors.yearsExperience.message}</p>
        )}
      </div>

      {/* Current location */}
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">
          Current Location (City, State)
        </label>
        <input
          {...register('currentLocation', { required: 'Required' })}
          placeholder="Dallas, TX"
          className={cn('form-input', errors.currentLocation && 'form-input-error')}
        />
        {errors.currentLocation && (
          <p className="mt-1.5 text-xs text-red-400">{errors.currentLocation.message}</p>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="flex-1 py-4 rounded-xl font-bold text-base border border-white/15 text-text-secondary hover:text-white hover:border-white/30 transition-all duration-200"
        >
          ← Back
        </button>
        <button
          type="submit"
          className="flex-[2] py-4 rounded-xl font-bold text-base bg-gradient-to-r from-accent-blue to-accent-green text-bg-primary hover:opacity-90 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          Continue →
        </button>
      </div>
    </form>
  );
}
