'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { Step2Data, EquipmentOption } from '@/types/form';
import { cn } from '@/lib/utils';

const EQUIPMENT_OPTIONS: EquipmentOption[] = [
  '1/2 Ton Pickup', '3/4 Ton Pickup', '1 Ton Pickup',
  'Flatbed Trailer', 'Gooseneck Trailer', 'Hotshot Trailer (40ft)',
];

const EXPERIENCE_OPTIONS = [
  'Less than 1 year', '1–2 years', '3–5 years', '5–10 years', '10+ years',
];

interface Props {
  defaultValues: Partial<Step2Data>;
  onNext: (data: Step2Data) => void;
  onBack: () => void;
}

export default function Step2({ defaultValues, onNext, onBack }: Props) {
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentOption | ''>(defaultValues.equipmentType ?? '');
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<Step2Data>({ defaultValues });

  const selectEquipment = (eq: EquipmentOption) => {
    setSelectedEquipment(eq);
    setValue('equipmentType', eq, { shouldValidate: true });
  };

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6">
      <div>
        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-3">
          Equipment Type
        </label>
        <input type="hidden" {...register('equipmentType', { required: 'Select your equipment' })} />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {EQUIPMENT_OPTIONS.map((eq) => (
            <button key={eq} type="button" onClick={() => selectEquipment(eq)}
              className={cn('px-3 py-2.5 rounded-lg text-sm font-medium text-left transition-all duration-150 border')}
              style={{
                background: selectedEquipment === eq ? 'rgba(249,115,22,0.1)' : 'rgba(255,255,255,0.03)',
                border: selectedEquipment === eq ? '1px solid rgba(249,115,22,0.5)' : '1px solid rgba(255,255,255,0.08)',
                color: selectedEquipment === eq ? '#f97316' : '#94a3b8',
              }}
            >
              {eq}
            </button>
          ))}
        </div>
        {errors.equipmentType && <p className="mt-1.5 text-xs text-accent-red">{errors.equipmentType.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
          Hot Shot Experience
        </label>
        <select {...register('yearsExperience', { required: 'Required' })}
          className={cn('form-input appearance-none', errors.yearsExperience && 'form-input-error')}
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='rgba(255,255,255,0.3)' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.2em' }}
        >
          <option value="" disabled>Select experience level</option>
          {EXPERIENCE_OPTIONS.map((opt) => (
            <option key={opt} value={opt} style={{ background: '#131820' }}>{opt}</option>
          ))}
        </select>
        {errors.yearsExperience && <p className="mt-1.5 text-xs text-accent-red">{errors.yearsExperience.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
          Current Location (City, State)
        </label>
        <input {...register('currentLocation', { required: 'Required' })} placeholder="Dallas, TX"
          className={cn('form-input', errors.currentLocation && 'form-input-error')} />
        {errors.currentLocation && <p className="mt-1.5 text-xs text-accent-red">{errors.currentLocation.message}</p>}
      </div>

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onBack} className="btn-outline flex-1 justify-center py-3.5">← Back</button>
        <button type="submit" className="btn-primary flex-[2] justify-center py-3.5">Continue →</button>
      </div>
    </form>
  );
}
