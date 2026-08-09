import React, { useState } from 'react';
import { Header } from './components/Header';
import { LandingHero } from './components/LandingHero';
import { CameraCapture } from './components/CameraCapture';
import { LoadingScreen } from './components/LoadingScreen';
import { ResultsView } from './components/ResultsView';
import { BillAnalysis } from './types';
import { SAMPLE_BILLS } from './data/sampleBills';

// Helper to compress base64 image on canvas before uploading to server
const compressBase64Image = (dataUrl: string, maxDimension = 1600, quality = 0.82): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > maxDimension || height > maxDimension) {
        if (width > height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      } else {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
};

export default function App() {
  const [viewState, setViewState] = useState<'landing' | 'camera' | 'loading' | 'results'>('landing');
  const [activeTab, setActiveTab] = useState<'home' | 'history' | 'reports' | 'profile'>('home');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<BillAnalysis | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // History state pre-populated with sample bills
  const [historyItems, setHistoryItems] = useState(
    SAMPLE_BILLS.map((sb) => ({
      id: sb.id,
      title: sb.title,
      category: sb.category,
      date: 'Aug 8, 2026',
      totalBilled: sb.mockData.totalBilled,
      savingsPotential: sb.mockData.savingsPotential,
      mockData: sb.mockData,
      imageUrl: sb.imageUrl,
    }))
  );

  // Process captured/uploaded base64 image
  const handleAnalyzeImage = async (base64Image: string) => {
    setViewState('loading');
    setErrorMessage(null);

    try {
      // Compress image for lightning fast upload
      const compressedImage = await compressBase64Image(base64Image);
      setSelectedImage(compressedImage);

      const response = await fetch('/api/analyze-bill', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image: compressedImage,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Server responded with status ${response.status}`);
      }

      const data: BillAnalysis = await response.json();
      setAnalysisResult(data);
      setViewState('results');

      // Save to history
      setHistoryItems((prev) => [
        {
          id: `scanned-${Date.now()}`,
          title: data.vendorName || 'Scanned Document',
          category: data.billType || 'Receipt',
          date: 'Just now',
          totalBilled: data.totalBilled,
          savingsPotential: data.savingsPotential,
          mockData: data,
          imageUrl: compressedImage,
        },
        ...prev,
      ]);
    } catch (err: any) {
      console.error('Failed to analyze bill:', err);
      setErrorMessage(
        err.message || 'Unable to analyze bill image. Please try again with a clearer photo.'
      );
      setViewState('landing');
    }
  };

  // Convert uploaded file to base64
  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === 'string') {
        handleAnalyzeImage(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Handle Preset Sample Bill Selection
  const handleSelectSample = (sampleData: BillAnalysis, imageUrl: string) => {
    setSelectedImage(imageUrl);
    setViewState('loading');
    setErrorMessage(null);

    // Short loading sequence for demo effect
    setTimeout(() => {
      setAnalysisResult(sampleData);
      setViewState('results');
    }, 1800);
  };

  const handleReset = () => {
    setViewState('landing');
    setSelectedImage(null);
    setAnalysisResult(null);
    setErrorMessage(null);
  };

  const handleTabChange = (tab: 'home' | 'history' | 'reports' | 'profile') => {
    setActiveTab(tab);
    if (tab === 'home' && viewState !== 'results') {
      setViewState('landing');
    }
  };

  const totalSavedAllTime = historyItems.reduce((acc, item) => acc + item.savingsPotential, 0);

  return (
    <div className="min-h-screen bg-[#f7f9ff] text-[#091d2e] flex flex-col font-['Work_Sans'] antialiased selection:bg-[#003c90] selection:text-white">
      {/* Top Header */}
      <Header
        onReset={handleReset}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        showBack={viewState === 'results' || activeTab !== 'home'}
        onBack={() => {
          if (viewState === 'results') {
            handleReset();
          } else {
            setActiveTab('home');
          }
        }}
      />

      {/* Error Alert Bar */}
      {errorMessage && (
        <div className="bg-[#ffe8e8] text-[#ba1a1a] border-b border-[#ffb4ab] px-4 py-3 shadow-xs flex items-center justify-between max-w-4xl mx-auto w-full mt-2 rounded-2xl">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
            <span className="material-symbols-outlined text-[20px]">error</span>
            <span>{errorMessage}</span>
          </div>
          <button
            onClick={() => setErrorMessage(null)}
            className="text-[#ba1a1a] hover:underline text-xs font-bold ml-2 shrink-0 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Body Content */}
      <main className="flex-1 w-full max-w-[1140px] mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {/* HOME TAB */}
        {activeTab === 'home' && (
          <>
            {viewState === 'landing' && (
              <LandingHero
                onScanClick={() => setViewState('camera')}
                onFileUpload={handleFileUpload}
                onSelectSample={handleSelectSample}
              />
            )}

            {viewState === 'loading' && <LoadingScreen imagePreview={selectedImage} />}

            {viewState === 'results' && analysisResult && (
              <ResultsView
                analysis={analysisResult}
                billImage={selectedImage}
                onScanAnother={handleReset}
              />
            )}
          </>
        )}

        {/* HISTORY TAB */}
        {activeTab === 'history' && (
          <div className="max-w-3xl mx-auto py-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#091d2e]">
                  Audit History
                </h2>
                <p className="text-xs text-[#434653]">
                  All previously scanned receipts and detected savings
                </p>
              </div>
              <button
                onClick={() => {
                  setActiveTab('home');
                  setViewState('camera');
                }}
                className="bg-[#0f52ba] text-white text-xs font-semibold px-4 py-2.5 rounded-full hover:opacity-90 flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">add_a_photo</span>
                <span>Scan New</span>
              </button>
            </div>

            <div className="space-y-3">
              {historyItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    setAnalysisResult(item.mockData);
                    setSelectedImage(item.imageUrl);
                    setActiveTab('home');
                    setViewState('results');
                  }}
                  className="bg-white p-4 rounded-2xl border border-[#d9eaff] hover:border-[#0f52ba] shadow-xs hover:shadow-md transition flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-14 h-14 rounded-xl object-cover shrink-0 border border-[#e3efff]"
                    />
                    <div>
                      <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-sm text-[#091d2e]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#434653]">{item.category} • {item.date}</p>
                      <p className="text-xs text-[#8b8e9d] mt-0.5">
                        Billed: ${item.totalBilled.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    {item.savingsPotential > 0 ? (
                      <span className="inline-block text-xs font-bold text-[#00743a] bg-[#e6f9ed] px-3 py-1 rounded-full border border-[#6bfe9c]/40">
                        Saved ${item.savingsPotential.toFixed(2)}
                      </span>
                    ) : (
                      <span className="inline-block text-xs font-semibold text-[#003c90] bg-[#e3efff] px-3 py-1 rounded-full">
                        Verified Fair
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REPORTS TAB */}
        {activeTab === 'reports' && (
          <div className="max-w-3xl mx-auto py-6 space-y-6">
            <div>
              <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#091d2e]">
                Savings Insights
              </h2>
              <p className="text-xs text-[#434653]">
                Total money protected and category audit metrics
              </p>
            </div>

            {/* Total Recovered Card */}
            <div className="bg-white p-6 rounded-3xl border border-[#d9eaff] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-[#00743a] uppercase tracking-wider block mb-1">
                  Total Money Protected
                </span>
                <span className="font-['Plus_Jakarta_Sans'] text-4xl sm:text-5xl font-extrabold text-[#00743a]">
                  ${totalSavedAllTime.toFixed(2)}
                </span>
                <p className="text-xs text-[#434653] mt-1">Across 4 audited statements this month</p>
              </div>

              <div className="bg-[#f7f9ff] p-4 rounded-2xl border border-[#e3efff] text-center w-full sm:w-auto">
                <span className="text-xs font-bold text-[#003c90] block">Average Error Rate</span>
                <span className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#091d2e]">75%</span>
                <span className="text-[11px] text-[#8b8e9d] block">of scanned bills had overcharges</span>
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="bg-white p-6 rounded-3xl border border-[#d9eaff] shadow-sm space-y-4">
              <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-base text-[#091d2e]">
                Overcharges by Category
              </h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Commercial / Vendor Services</span>
                    <span className="text-[#00743a]">$60.00 saved</span>
                  </div>
                  <div className="w-full h-3 bg-[#e3efff] rounded-full overflow-hidden">
                    <div className="h-full bg-[#0f52ba] rounded-full w-[70%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Medical & Healthcare</span>
                    <span className="text-[#00743a]">$12.50 saved</span>
                  </div>
                  <div className="w-full h-3 bg-[#e3efff] rounded-full overflow-hidden">
                    <div className="h-full bg-[#6bfe9c] rounded-full w-[20%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Restaurant & Dining</span>
                    <span className="text-[#00743a]">$2.10 saved</span>
                  </div>
                  <div className="w-full h-3 bg-[#e3efff] rounded-full overflow-hidden">
                    <div className="h-full bg-[#003c90] rounded-full w-[10%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PROFILE TAB */}
        {activeTab === 'profile' && (
          <div className="max-w-xl mx-auto py-6 space-y-6">
            <div>
              <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#091d2e]">
                User Settings & Preferences
              </h2>
              <p className="text-xs text-[#434653]">
                Configure dispute signature, default tone, and AI preferences
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-[#d9eaff] shadow-sm space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#091d2e] mb-1">
                  Dispute Email Sender Signature
                </label>
                <input
                  type="text"
                  defaultValue="Alex Johnson"
                  className="w-full p-3 bg-[#f7f9ff] border border-[#d9eaff] rounded-xl text-xs font-semibold text-[#091d2e] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#091d2e] mb-1">
                  Default Contact Email
                </label>
                <input
                  type="email"
                  defaultValue="alex.johnson@example.com"
                  className="w-full p-3 bg-[#f7f9ff] border border-[#d9eaff] rounded-xl text-xs font-semibold text-[#091d2e] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#091d2e] mb-1">
                  Preferred Dispute Tone
                </label>
                <select className="w-full p-3 bg-[#f7f9ff] border border-[#d9eaff] rounded-xl text-xs font-semibold text-[#091d2e] focus:outline-none">
                  <option value="polite">Polite & Constructive (Recommended)</option>
                  <option value="formal">Formal Legal Statement</option>
                  <option value="short">Direct Short Text</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => alert('Settings saved successfully!')}
                  className="w-full bg-[#0f52ba] text-white font-semibold text-xs py-3.5 rounded-full hover:opacity-90 cursor-pointer"
                >
                  Save Preferences
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Camera Modal */}
      {viewState === 'camera' && (
        <CameraCapture
          onCapture={(base64) => handleAnalyzeImage(base64)}
          onClose={() => setViewState('landing')}
        />
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-[#e3efff] py-6 px-4 text-center text-xs text-[#434653]">
        <div className="max-w-[1140px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-['Plus_Jakarta_Sans'] font-bold text-[#003c90]">
            <span>FairBill — AI Bill Auditor</span>
          </div>
          <p className="text-[11px] text-[#8b8e9d]">
            Powered by Google Stitch Design System & Gemini Multimodal Vision AI.
          </p>
        </div>
      </footer>
    </div>
  );
}

