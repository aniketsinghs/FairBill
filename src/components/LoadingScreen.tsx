import React, { useState, useEffect } from 'react';

interface LoadingScreenProps {
  imagePreview?: string | null;
}

const AUDIT_STEPS = [
  'Scanning bill layout & recognizing text...',
  'Extracting line items, quantities, and unit prices...',
  'Recalculating subtotals, taxes, and independent sums...',
  'Cross-auditing for duplicate charges, hidden fees, and tax errors...',
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ imagePreview }) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < AUDIT_STEPS.length - 1 ? prev + 1 : prev));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-xl mx-auto py-12 px-4 flex flex-col items-center justify-center text-center">
      {/* Scanner Visual Frame */}
      <div className="relative w-48 h-64 sm:w-56 sm:h-72 mb-8 bg-[#091d2e] border-2 border-[#e3efff] rounded-2xl overflow-hidden shadow-xl flex items-center justify-center">
        {imagePreview ? (
          <img
            src={imagePreview}
            alt="Bill being analyzed"
            className="w-full h-full object-cover opacity-80"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-[#8b8e9d] gap-2 p-4">
            <span className="material-symbols-outlined text-[#6bfe9c] text-5xl animate-pulse">
              document_scanner
            </span>
            <span className="font-['Work_Sans'] text-xs font-medium text-white/80">Receipt Document</span>
          </div>
        )}

        {/* Animated Scanner Beam */}
        <div className="absolute inset-x-0 h-1 bg-[#6bfe9c] shadow-[0_0_15px_#6bfe9c] scan-line-anim top-0" />

        {/* Overlay Pulse */}
        <div className="absolute bottom-3 left-3 right-3 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center justify-center gap-1.5 text-xs text-[#6bfe9c] font-semibold">
          <span className="material-symbols-outlined text-[16px] animate-spin">auto_awesome</span>
          <span>Gemini AI Auditing</span>
        </div>
      </div>

      <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#091d2e] mb-2">
        Analyzing your bill...
      </h2>
      <p className="font-['Work_Sans'] text-sm text-[#434653] mb-8 max-w-md">
        Our AI auditor is checking every line item for overcharges, duplicate fees, and math mistakes.
      </p>

      {/* Audit Step Status List */}
      <div className="w-full max-w-md bg-white border border-[#e3efff] rounded-2xl p-4 shadow-sm space-y-3 text-left">
        {AUDIT_STEPS.map((stepText, idx) => {
          const isDone = idx < currentStep;
          const isCurrent = idx === currentStep;

          return (
            <div
              key={idx}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                isCurrent
                  ? 'bg-[#edf4ff] border border-[#0f52ba]/30 text-[#003c90] font-semibold'
                  : isDone
                  ? 'text-[#091d2e]'
                  : 'text-[#8b8e9d] opacity-60'
              }`}
            >
              <div className="shrink-0">
                {isDone ? (
                  <span className="material-symbols-outlined text-[#00743a] text-[20px]">
                    check_circle
                  </span>
                ) : isCurrent ? (
                  <span className="material-symbols-outlined text-[#0f52ba] text-[20px] animate-spin">
                    progress_activity
                  </span>
                ) : (
                  <span className="material-symbols-outlined text-[#c3c6d5] text-[20px]">
                    radio_button_unchecked
                  </span>
                )}
              </div>
              <span className="font-['Work_Sans'] text-xs sm:text-sm">{stepText}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

