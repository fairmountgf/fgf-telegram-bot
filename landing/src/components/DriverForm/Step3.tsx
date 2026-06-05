'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { Step3Data } from '@/types/form';
import { cn } from '@/lib/utils';

const DOCS = [
  { key: 'license', label: "Driver's License", required: true },
  { key: 'insurance', label: 'Commercial Insurance', required: true },
  { key: 'registration', label: 'Vehicle Registration', required: false },
  { key: 'dot', label: 'DOT / MC Certificate', required: false },
];

interface Props {
  defaultValues: Partial<Step3Data>;
  onNext: (data: Step3Data) => void;
  onBack: () => void;
  isSubmitting?: boolean;
}

export default function Step3({ defaultValues, onNext, onBack, isSubmitting }: Props) {
  const [uploaded, setUploaded] = useState<Record<string, string>>({});
  const { register, handleSubmit, formState: { errors } } = useForm<Step3Data>({ defaultValues });

  const handleFile = (key: string, file: File | null) => {
    if (file) setUploaded((prev) => ({ ...prev, [key]: file.name }));
  };

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6">
      <div>
        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-3">
          Documents{' '}
          <span className="text-text-muted font-normal normal-case tracking-normal">
            (optional — can be submitted after approval)
          </span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {DOCS.map((doc) => (
            <label key={doc.key}
              className="relative flex items-center gap-3 p-3.5 rounded-lg cursor-pointer transition-all duration-150"
              style={{
                background: uploaded[doc.key] ? 'rgba(22,163,74,0.06)' : 'rgba(255,255,255,0.02)',
                border: uploaded[doc.key] ? '1px solid rgba(22,163,74,0.3)' : '1px solid rgba(255,255,255,0.08)',
              }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); handleFile(doc.key, e.dataTransfer.files[0]); }}
            >
              <input type="file" className="sr-only" accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => handleFile(doc.key, e.target.files?.[0] ?? null)} />
              <div
                className="w-8 h-8 rounded-md flex items-center justify-center shrink-0 text-base"
                style={{ background: 'rgba(255,255,255,0.04)' }}
              >
                {uploaded[doc.key] ? '✓' : '↑'}
              </div>
              <div>
                <div className="text-sm font-medium text-white">{doc.label}</div>
                <div className="text-xs" style={{ color: uploaded[doc.key] ? '#16a34a' : '#475569' }}>
                  {uploaded[doc.key] ? uploaded[doc.key] : doc.required ? 'Required · Click to upload' : 'Optional'}
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input type="checkbox" {...register('agreedToTerms', { required: 'You must agree to continue' })}
            className="mt-0.5 w-4 h-4 cursor-pointer" style={{ accentColor: '#f97316' }} />
          <span className="text-sm text-text-secondary leading-relaxed">
            I agree to be contacted by FGF Hot Shot dispatch about driver opportunities.
            Submitting this form does not guarantee a load or driver agreement.
          </span>
        </label>
        {errors.agreedToTerms && <p className="mt-1.5 text-xs text-accent-red">{errors.agreedToTerms.message}</p>}
      </div>

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onBack} className="btn-outline flex-1 justify-center py-3.5">← Back</button>
        <button type="submit" disabled={isSubmitting}
          className={cn('btn-primary flex-[2] justify-center py-3.5', isSubmitting && 'opacity-60 cursor-not-allowed')}
        >
          {isSubmitting ? 'Submitting…' : 'Start Earning Now →'}
        </button>
      </div>
    </form>
  );
}
