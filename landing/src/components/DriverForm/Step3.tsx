'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { Step3Data } from '@/types/form';
import { cn } from '@/lib/utils';

const DOCS = [
  { key: 'license', label: "Driver's License", icon: '🪪', required: true },
  { key: 'insurance', label: 'Commercial Insurance', icon: '📋', required: true },
  { key: 'registration', label: 'Vehicle Registration', icon: '🚛', required: false },
  { key: 'dot', label: 'DOT / MC Certificate', icon: '📄', required: false },
];

interface Props {
  defaultValues: Partial<Step3Data>;
  onNext: (data: Step3Data) => void;
  onBack: () => void;
  isSubmitting?: boolean;
}

export default function Step3({ defaultValues, onNext, onBack, isSubmitting }: Props) {
  const [uploaded, setUploaded] = useState<Record<string, string>>({});
  const [dragOver, setDragOver] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step3Data>({ defaultValues });

  const handleFile = (key: string, file: File | null) => {
    if (file) {
      setUploaded((prev) => ({ ...prev, [key]: file.name }));
    }
  };

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6">
      {/* Document upload */}
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-3">
          Documents{' '}
          <span className="text-text-muted text-xs font-normal">(optional — can be sent later)</span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {DOCS.map((doc) => (
            <label
              key={doc.key}
              className={cn(
                'relative flex flex-col items-center gap-2 p-4 rounded-xl border cursor-pointer transition-all duration-200',
                dragOver === doc.key
                  ? 'border-accent-blue/60 bg-accent-blue/10'
                  : uploaded[doc.key]
                  ? 'border-accent-green/40 bg-accent-green/5'
                  : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20'
              )}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(doc.key);
              }}
              onDragLeave={() => setDragOver(null)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(null);
                const file = e.dataTransfer.files[0];
                handleFile(doc.key, file);
              }}
            >
              <input
                type="file"
                className="sr-only"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => handleFile(doc.key, e.target.files?.[0] ?? null)}
              />
              <span className="text-2xl">{doc.icon}</span>
              <div className="text-center">
                <div className="text-sm font-medium text-white">{doc.label}</div>
                {uploaded[doc.key] ? (
                  <div className="text-xs text-accent-green mt-0.5">
                    ✓ {uploaded[doc.key]}
                  </div>
                ) : (
                  <div className="text-xs text-text-muted mt-0.5">
                    {doc.required ? 'Required · ' : ''}Drop or click
                  </div>
                )}
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Terms */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer group">
          <input
            type="checkbox"
            {...register('agreedToTerms', { required: 'You must agree to continue' })}
            className="mt-0.5 w-4 h-4 accent-[#00d4ff] cursor-pointer"
          />
          <span className="text-sm text-text-secondary leading-relaxed">
            I agree to be contacted by FGF Hot Shot about driver opportunities.
            I understand that submitting this form does not guarantee a load or
            driver agreement.
          </span>
        </label>
        {errors.agreedToTerms && (
          <p className="mt-1.5 text-xs text-red-400">{errors.agreedToTerms.message}</p>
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
          disabled={isSubmitting}
          className={cn(
            'flex-[2] py-4 rounded-xl font-bold text-base text-bg-primary transition-all duration-200',
            isSubmitting
              ? 'bg-white/20 text-white/50 cursor-not-allowed'
              : 'bg-gradient-to-r from-accent-blue to-accent-green hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]'
          )}
        >
          {isSubmitting ? 'Submitting…' : 'Start Earning Now →'}
        </button>
      </div>
    </form>
  );
}
