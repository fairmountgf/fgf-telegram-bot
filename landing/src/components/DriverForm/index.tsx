'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Step1 from './Step1';
import Step2 from './Step2';
import Step3 from './Step3';
import type { AllFormData } from '@/types/form';
import { cn } from '@/lib/utils';

const STEPS = [
  { number: 1, label: 'Contact' },
  { number: 2, label: 'Equipment' },
  { number: 3, label: 'Documents' },
];

export default function DriverForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<AllFormData>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const goNext = (stepData: Partial<AllFormData>) => {
    setFormData((prev) => ({ ...prev, ...stepData }));
    setStep((s) => s + 1);
  };

  const goBack = () => setStep((s) => s - 1);

  const handleFinalSubmit = async (stepData: Partial<AllFormData>) => {
    setIsSubmitting(true);
    await new Promise((res) => setTimeout(res, 1200));
    console.log('Application:', { ...formData, ...stepData });
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section id="apply" className="section-pad bg-bg-primary relative">
      <div className="divider absolute top-0 left-0 right-0" />

      {/* Subtle bg glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(249,115,22,0.05) 0%, transparent 70%)' }}
      />

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-0.5 bg-accent-orange" />
            <span className="text-xs font-bold text-accent-orange uppercase tracking-[0.16em]">
              Join the Network
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase mb-4"
            style={{ letterSpacing: '-0.02em' }}
          >
            Apply as a{' '}
            <span className="text-gradient-amber">Driver</span>
          </h2>
          <p className="text-text-secondary text-base">
            3 minutes to fill out. We call within 24 hours. No commitment
            until you agree to your first load.
          </p>
        </div>

        {/* Card */}
        <div
          className="rounded-xl overflow-hidden"
          style={{
            background: '#0f141c',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 4px 40px rgba(0,0,0,0.5)',
          }}
        >
          {!submitted ? (
            <>
              {/* Progress bar */}
              <div
                className="px-8 pt-7 pb-6"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="flex items-center">
                  {STEPS.map((s, i) => (
                    <div key={s.number} className="flex items-center flex-1 last:flex-none">
                      <div className="flex flex-col items-center gap-1.5">
                        <div
                          className={cn(
                            'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black transition-all duration-300',
                          )}
                          style={{
                            background:
                              step > s.number
                                ? '#16a34a'
                                : step === s.number
                                ? '#f97316'
                                : 'rgba(255,255,255,0.06)',
                            color:
                              step > s.number || step === s.number ? '#000' : '#475569',
                          }}
                        >
                          {step > s.number ? '✓' : s.number}
                        </div>
                        <span
                          className="text-[10px] font-medium uppercase tracking-wider whitespace-nowrap"
                          style={{ color: step >= s.number ? '#94a3b8' : '#475569' }}
                        >
                          {s.label}
                        </span>
                      </div>
                      {i < STEPS.length - 1 && (
                        <div
                          className="flex-1 h-0.5 mx-3 mb-4 rounded transition-all duration-500"
                          style={{
                            background: step > s.number ? '#16a34a' : 'rgba(255,255,255,0.08)',
                          }}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Step content */}
              <div className="px-8 py-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.2 }}
                  >
                    {step === 1 && <Step1 defaultValues={formData} onNext={(d) => goNext(d)} />}
                    {step === 2 && <Step2 defaultValues={formData} onNext={(d) => goNext(d)} onBack={goBack} />}
                    {step === 3 && <Step3 defaultValues={formData} onNext={(d) => handleFinalSubmit(d)} onBack={goBack} isSubmitting={isSubmitting} />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </>
          ) : (
            /* Success */
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="p-10 text-center"
            >
              <div
                className="w-16 h-16 mx-auto mb-5 rounded-xl flex items-center justify-center"
                style={{
                  background: 'rgba(22,163,74,0.1)',
                  border: '1px solid rgba(22,163,74,0.3)',
                }}
              >
                <svg viewBox="0 0 24 24" className="w-8 h-8 text-accent-green" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <motion.path
                    d="M5 13l4 4L19 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-white uppercase mb-3" style={{ letterSpacing: '-0.01em' }}>
                You&apos;re in the Queue
              </h3>
              <p className="text-text-secondary text-base mb-2">
                Expect a call within{' '}
                <span className="text-accent-amber font-bold">24 hours</span> from our dispatch team.
              </p>
              <p className="text-text-muted text-sm">
                Confirmation sent to {(formData as { email?: string }).email ?? 'your email'}
              </p>
              <div
                className="mt-7 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-text-muted"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                Application #{Math.floor(Math.random() * 9000 + 1000)} received
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
