import React, { useRef } from 'react';
import { SAMPLE_BILLS } from '../data/sampleBills';
import { BillAnalysis } from '../types';

interface LandingHeroProps {
  onScanClick: () => void;
  onFileUpload: (file: File) => void;
  onSelectSample: (sample: BillAnalysis, imageUrl: string) => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onScanClick,
  onFileUpload,
  onSelectSample,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileUpload(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileUpload(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="w-full max-w-[1140px] mx-auto px-4 sm:px-6 pt-6 sm:pt-12 pb-16 flex flex-col items-center">
      {/* Hero Icon & Text Section */}
      <section className="text-center w-full max-w-2xl mx-auto flex flex-col items-center space-y-6 mb-12">
        <div className="w-24 h-24 bg-[#d9eaff] rounded-full flex items-center justify-center mb-2 shadow-sm shadow-[#003c90]/5">
          <span className="material-symbols-outlined text-[#003c90] text-5xl">
            document_scanner
          </span>
        </div>

        <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl sm:text-4xl text-[#091d2e] leading-tight max-w-xl">
          Catch what you're being overcharged for — before you pay.
        </h2>

        <p className="font-['Work_Sans'] text-base sm:text-lg text-[#434653] max-w-md leading-relaxed">
          FairBill acts as your personal financial auditor, scanning medical bills, utilities, and invoices to identify errors and hidden fees instantly.
        </p>

        {/* Primary Action Button */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <button
            id="hero-scan-bill-btn"
            onClick={onScanClick}
            className="bg-[#0f52ba] text-white font-['Work_Sans'] font-semibold text-base px-8 py-4 rounded-full min-h-[48px] shadow-md shadow-[#003c90]/20 hover:opacity-90 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">add_a_photo</span>
            <span>Scan Your Bill</span>
          </button>

          <button
            id="hero-upload-file-btn"
            onClick={() => fileInputRef.current?.click()}
            className="bg-[#e3efff] text-[#003c90] font-['Work_Sans'] font-semibold text-sm px-6 py-3.5 rounded-full hover:bg-[#d1e4fb] active:scale-95 transition-all duration-200 flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">upload_file</span>
            <span>Upload Image</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
      </section>

      {/* Drag & Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className="w-full max-w-lg border-2 border-dashed border-[#c3c6d5] hover:border-[#0f52ba] rounded-2xl p-6 bg-white hover:bg-[#edf4ff]/50 transition-all cursor-pointer flex flex-col items-center justify-center text-center group mb-12 shadow-sm"
      >
        <span className="material-symbols-outlined text-[#0f52ba] text-3xl mb-2 group-hover:scale-110 transition-transform">
          cloud_upload
        </span>
        <p className="font-['Work_Sans'] text-sm font-semibold text-[#091d2e]">
          Drag & drop your receipt or invoice image here
        </p>
        <p className="font-['Work_Sans'] text-xs text-[#434653] mt-1">
          Supports JPG, PNG, HEIC, WEBP photos up to 25MB
        </p>
      </div>

      {/* Bento Grid / Features Cards (Exact 3 Cards from Image 5) */}
      <section className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm shadow-[#003c90]/5 flex flex-col gap-3 border border-[#d9eaff] text-left">
          <div className="w-10 h-10 bg-[#6bfe9c]/30 rounded-lg flex items-center justify-center text-[#00743a]">
            <span className="material-symbols-outlined text-[24px]">check_circle</span>
          </div>
          <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#091d2e]">
            Instant Audits
          </h3>
          <p className="font-['Work_Sans'] text-sm text-[#434653] leading-relaxed">
            Upload any complex bill. Our system checks it against regional averages and common error patterns in seconds.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm shadow-[#003c90]/5 flex flex-col gap-3 border border-[#d9eaff] text-left">
          <div className="w-10 h-10 bg-[#d9eaff] rounded-lg flex items-center justify-center text-[#003c90]">
            <span className="material-symbols-outlined text-[24px]">trending_down</span>
          </div>
          <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#091d2e]">
            Save Money
          </h3>
          <p className="font-['Work_Sans'] text-sm text-[#434653] leading-relaxed">
            Identify duplicate charges, out-of-network surprises, and incorrect coding before the payment leaves your account.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm shadow-[#003c90]/5 flex flex-col gap-3 border border-[#d9eaff] text-left">
          <div className="w-10 h-10 bg-[#e0e3e2] rounded-lg flex items-center justify-center text-[#434847]">
            <span className="material-symbols-outlined text-[24px]">lock</span>
          </div>
          <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#091d2e]">
            Private & Secure
          </h3>
          <p className="font-['Work_Sans'] text-sm text-[#434653] leading-relaxed">
            Your sensitive financial and medical data is encrypted end-to-end. We don't store your documents after analysis.
          </p>
        </div>
      </section>

      {/* Preset Sample Bills Section for Interactive Demo */}
      <section className="w-full">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#091d2e]">
              Try Sample Scenarios
            </h3>
            <p className="font-['Work_Sans'] text-xs sm:text-sm text-[#434653]">
              Test FairBill instantly with pre-loaded real-world bill scenarios
            </p>
          </div>
          <span className="text-xs font-semibold text-[#003c90] bg-[#e3efff] px-3 py-1 rounded-full">
            4 Demo Presets
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SAMPLE_BILLS.map((sample) => (
            <button
              key={sample.id}
              id={`sample-bill-${sample.id}`}
              onClick={() => onSelectSample(sample.mockData, sample.imageUrl)}
              className="group bg-white p-4 rounded-2xl border border-[#e3efff] hover:border-[#0f52ba] text-left transition shadow-xs hover:shadow-md flex items-start gap-4 cursor-pointer"
            >
              <img
                src={sample.imageUrl}
                alt={sample.title}
                className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#edf4ff]"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-['Plus_Jakarta_Sans'] font-bold text-sm text-[#091d2e] truncate">
                    {sample.title}
                  </span>
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                      sample.mockData.savingsPotential > 0
                        ? 'bg-[#6bfe9c]/30 text-[#00743a]'
                        : 'bg-[#e3efff] text-[#003c90]'
                    }`}
                  >
                    {sample.badge}
                  </span>
                </div>
                <p className="font-['Work_Sans'] text-xs text-[#434653] mb-1">{sample.category}</p>
                <p className="font-['Work_Sans'] text-xs text-[#003c90] font-medium line-clamp-1 group-hover:underline">
                  {sample.tagline}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

