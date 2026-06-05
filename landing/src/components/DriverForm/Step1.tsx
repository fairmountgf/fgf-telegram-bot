'use client';

import { useForm } from 'react-hook-form';
import type { Step1Data } from '@/types/form';
import { cn } from '@/lib/utils';

interface Props {
  defaultValues: Partial<Step1Data>;
  onNext: (data: Step1Data) => void;
}

export default function Step1({ defaultValues, onNext }: Props) {
  const { register, handleSubmit, formState: { errors } } = useForm<Step1Data>({ defaultValues });

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">First Name</label>
          <input {...register('firstName', { required: 'Required' })} placeholder="Marcus"
            className={cn('form-input', errors.firstName && 'form-input-error')} />
          {errors.firstName && <p className="mt-1.5 text-xs text-accent-red">{errors.firstName.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">Last Name</label>
          <input {...register('lastName', { required: 'Required' })} placeholder="Thompson"
            className={cn('form-input', errors.lastName && 'form-input-error')} />
          {errors.lastName && <p className="mt-1.5 text-xs text-accent-red">{errors.lastName.message}</p>}
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">Phone Number</label>
        <input {...register('phone', { required: 'Required', pattern: { value: /^\+?1?\s?[\d\s\-().]{10,}$/, message: 'Invalid phone' } })}
          type="tel" placeholder="(555) 867-5309"
          className={cn('form-input', errors.phone && 'form-input-error')} />
        {errors.phone && <p className="mt-1.5 text-xs text-accent-red">{errors.phone.message}</p>}
      </div>
      <div>
        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">Email Address</label>
        <input {...register('email', { required: 'Required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' } })}
          type="email" placeholder="marcus@example.com"
          className={cn('form-input', errors.email && 'form-input-error')} />
        {errors.email && <p className="mt-1.5 text-xs text-accent-red">{errors.email.message}</p>}
      </div>
      <div className="pt-2">
        <button type="submit" className="btn-primary w-full justify-center text-base py-3.5">
          Continue →
        </button>
      </div>
    </form>
  );
}
