'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Step1 from './Step1';
import Step2 from './Step2';
import Step3 from './Step3';
import type { AllFormData } from '@/types/form';
import { cn } from '@/lib/utils';

const STEPS = [
  { number: 1, label: 'Personal Info' },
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
    const finalData = { ...formData, ...stepData };
    // Simulate async submission
    await new Promise((res) => setTimeout(res, 1200));
    console.log('Driver application:', finalData);
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section
      id="apply"
      className="section-padding bg-bg-elevated relative overflow-hidden"
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(0,212,255,0.2), transparent)',
        }}
      />

      {/* Background glow */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[400px] opacity-5 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, #00ff88 0%, transparent 70%)',
        }}
      />

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-accent-green/20 mb-4">
            <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
            <span className="text-xs font-medium text-accent-green uppercase tracking-widest">
              Join the Network
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Apply as a{' '}
            <span className="text-gradient-hero">Driver</span>
          </h2>
          <p className="text-text-secondary text-lg">
            Takes 3 minutes. We call within 24 hours. No commitment until you
            agree to your first load.
          </p>
        </div>

        {/* Form card */}
        <div className="glass border border-white/[0.08] rounded-2xl shadow-glass overflow-hidden">
          {!submitted ? (
            <>
              {/* Progress indicator */}
              <div className="px-8 pt-8 pb-6">
                <div className="flex items-center">
                  {STEPS.map((s, i) => (
                    <div key={s.number} className="flex items-center flex-1 last:flex-none">
                      {/* Step circle */}
                      <div className="flex flex-col items-center">
                        <div
                          className={cn(
                            'w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 border-2',
                            step > s.number
                              ? 'bg-accent-green border-accent-green text-bg-primary'
                              : step === s.number
                              ? 'border-accent-blue text-accent-blue bg-accent-blue/10 shadow-[0_0_12px_rgba(0,212,255,0.3)]'
                              : 'border-white/15 text-text-muted'
                          )}
                        >
                          {step > s.number ? '✓' : s.number}
                        </div>
                        <div
                          className={cn(
                            'text-[10px] mt-1.5 font-medium whitespace-nowrap',
                            step >= s.number ? 'text-text-secondary' : 'text-text-muted'
                          )}
                        >
                          {s.label}
                        </div>
                      </div>
                      {/* Connector */}
                      {i < STEPS.length - 1 && (
                        <div
                          className={cn(
                            'flex-1 h-0.5 mx-3 mb-4 rounded transition-all duration-500',
                            step > s.number ? 'bg-accent-green' : 'bg-white/[0.08]'
                          )}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Step content */}
              <div className="px-8 pb-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                  >
                    {step === 1 && (
                      <Step1
                        defaultValues={formData}
                        onNext={(data) => goNext(data)}
                      />
                    )}
                    {step === 2 && (
                      <Step2
                        defaultValues={formData}
                        onNext={(data) => goNext(data)}
                        onBack={goBack}
                      />
                    )}
                    {step === 3 && (
                      <Step3
                        defaultValues={formData}
                        onNext={(data) => handleFinalSubmit(data)}
                        onBack={goBack}
                        isSubmitting={isSubmitting}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </>
          ) : (
            /* Success state */
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="p-10 text-center"
            >
              {/* Animated checkmark */}
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent-green/10 border-2 border-accent-green flex items-center justify-center shadow-glow-green">
                <svg
                  viewBox="0 0 24 24"
                  className="w-10 h-10 text-accent-green"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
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

              <h3 className="text-2xl sm:text-3xl font-black text-white mb-3">
                You&apos;re in the Queue
              </h3>
              <p className="text-text-secondary text-lg mb-2">
                We&apos;ll call you within{' '}
                <span className="text-accent-green font-bold">24 hours</span> to
                discuss your first load.
              </p>
              <p className="text-text-muted text-sm">
                Check your email for a confirmation from dispatch@fgfhotshot.com
              </p>

              <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent-blue/20">
                <span className="w-2 h-2 rounded-full bg-accent-blue animate-pulse" />
                <span className="text-sm text-text-secondary">
                  Application #{Math.floor(Math.random() * 9000 + 1000)} received
                </span>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
