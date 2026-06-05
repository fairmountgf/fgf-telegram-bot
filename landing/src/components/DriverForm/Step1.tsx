'use client';

import { useForm } from 'react-hook-form';
import type { Step1Data } from '@/types/form';
import { cn } from '@/lib/utils';

interface Props {
  defaultValues: Partial<Step1Data>;
  onNext: (data: Step1Data) => void;
}

export default function Step1({ defaultValues, onNext }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step1Data>({ defaultValues });

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            First Name
          </label>
          <input
            {...register('firstName', { required: 'Required' })}
            placeholder="Marcus"
            className={cn('form-input', errors.firstName && 'form-input-error')}
          />
          {errors.firstName && (
            <p className="mt-1.5 text-xs text-red-400">{errors.firstName.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Last Name
          </label>
          <input
            {...register('lastName', { required: 'Required' })}
            placeholder="Thompson"
            className={cn('form-input', errors.lastName && 'form-input-error')}
          />
          {errors.lastName && (
            <p className="mt-1.5 text-xs text-red-400">{errors.lastName.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">
          Phone Number
        </label>
        <input
          {...register('phone', {
            required: 'Required',
            pattern: {
              value: /^\+?1?\s?[\d\s\-().]{10,}$/,
              message: 'Enter a valid phone number',
            },
          })}
          type="tel"
          placeholder="(555) 867-5309"
          className={cn('form-input', errors.phone && 'form-input-error')}
        />
        {errors.phone && (
          <p className="mt-1.5 text-xs text-red-400">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">
          Email Address
        </label>
        <input
          {...register('email', {
            required: 'Required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Enter a valid email',
            },
          })}
          type="email"
          placeholder="marcus@example.com"
          className={cn('form-input', errors.email && 'form-input-error')}
        />
        {errors.email && (
          <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p>
        )}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="w-full py-4 rounded-xl font-bold text-base bg-gradient-to-r from-accent-blue to-accent-green text-bg-primary hover:opacity-90 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          Continue →
        </button>
      </div>
    </form>
  );
}
