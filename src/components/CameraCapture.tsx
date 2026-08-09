import React, { useRef, useState, useEffect } from 'react';

interface CameraCaptureProps {
  onCapture: (base64Image: string) => void;
  onClose: () => void;
}

export const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const nativeCameraRef = useRef<HTMLInputElement | null>(null);

  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [capturedPreview, setCapturedPreview] = useState<string | null>(null);
  const [docType, setDocType] = useState<'receipt' | 'invoice'>('receipt');
  const [autoMode, setAutoMode] = useState(true);
  const [flashOn, setFlashOn] = useState(false);

  const startCamera = async () => {
    setCameraError(null);
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }

    // Progressive camera constraint fallbacks for mobile browsers
    const constraintOptions: MediaStreamConstraints[] = [
      { video: { facingMode: { ideal: 'environment' } }, audio: false },
      { video: { facingMode: 'environment' }, audio: false },
      { video: true, audio: false },
    ];

    let mediaStream: MediaStream | null = null;
    let lastError: any = null;

    for (const constraints of constraintOptions) {
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
        if (mediaStream) break;
      } catch (err) {
        lastError = err;
      }
    }

    if (mediaStream) {
      setStream(mediaStream);
    } else {
      console.error('All camera constraint attempts failed:', lastError);
      setCameraError('Live camera stream unavailable in this browser window. Tap "Open Camera App" or "Gallery" below.');
    }
  };

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  // Ensure stream is assigned to video element as soon as both are available
  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
      videoRef.current
        .play()
        .catch((e) => console.log('Video play error or user gesture required:', e));
    }
  }, [stream]);

  const handleTakeSnap = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
    setCapturedPreview(dataUrl);
  };

  const handleConfirmPhoto = () => {
    if (capturedPreview) {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      onCapture(capturedPreview);
    }
  };

  const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result && typeof event.target.result === 'string') {
          if (stream) {
            stream.getTracks().forEach((track) => track.stop());
          }
          onCapture(event.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black text-white font-['Work_Sans'] h-screen w-screen overflow-hidden flex flex-col relative select-none">
      {/* Top App Bar (Dark Transparent overlay) */}
      <header className="flex items-center justify-between px-4 sm:px-6 w-full h-16 absolute top-0 z-30 pt-safe bg-gradient-to-b from-black/80 to-transparent">
        <button
          onClick={onClose}
          className="w-11 h-11 flex items-center justify-center text-white hover:opacity-80 active:scale-95 transition-transform duration-150 rounded-full bg-black/40 backdrop-blur-md cursor-pointer"
          aria-label="Close scanner"
        >
          <span className="material-symbols-outlined text-[24px]">close</span>
        </button>

        <div className="flex gap-3">
          <button
            onClick={() => setFlashOn(!flashOn)}
            className="w-11 h-11 flex items-center justify-center text-white hover:opacity-80 active:scale-95 transition-transform duration-150 rounded-full bg-black/40 backdrop-blur-md cursor-pointer"
            aria-label="Toggle flash"
          >
            <span className="material-symbols-outlined text-[22px]">
              {flashOn ? 'flash_on' : 'flash_off'}
            </span>
          </button>
          <button
            onClick={() => alert('Position receipt flat in bright light with all numbers visible.')}
            className="w-11 h-11 flex items-center justify-center text-white hover:opacity-80 active:scale-95 transition-transform duration-150 rounded-full bg-black/40 backdrop-blur-md cursor-pointer"
            aria-label="Help"
          >
            <span className="material-symbols-outlined text-[22px]">help_outline</span>
          </button>
        </div>
      </header>

      {/* Main Viewport */}
      <main className="flex-1 relative w-full h-full bg-black flex items-center justify-center overflow-hidden">
        {capturedPreview ? (
          <img src={capturedPreview} alt="Captured preview" className="w-full h-full object-contain" />
        ) : (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`w-full h-full object-cover opacity-90 ${stream ? 'block' : 'hidden'}`}
            />
            {!stream && (
              <div className="relative w-full h-full bg-[#1e232a] flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80"
                  alt="Receipt preview background"
                  className="w-full h-full object-cover opacity-40 blur-[2px]"
                />
              </div>
            )}
          </>
        )}

        {/* Framing Overlay Guide */}
        <div className="absolute inset-0 flex flex-col pointer-events-none z-10">
          <div className="flex-1 bg-black/50"></div>
          <div className="flex w-full justify-center px-6">
            <div className="relative w-[280px] sm:w-[320px] h-[380px] sm:h-[420px] border border-white/40 rounded-2xl shrink-0 overflow-hidden shadow-2xl">
              {/* Corner Markers in #6bfe9c */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#6bfe9c] rounded-tl-2xl"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#6bfe9c] rounded-tr-2xl"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#6bfe9c] rounded-bl-2xl"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#6bfe9c] rounded-br-2xl"></div>

              {/* Scanning Animation Line */}
              {!capturedPreview && (
                <div className="absolute top-0 left-0 w-full h-1 bg-[#6bfe9c] shadow-[0_0_12px_#6bfe9c] scan-line-anim"></div>
              )}

              {/* Center Instruction Pill */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center w-full px-4">
                <p className="text-white/90 text-xs sm:text-sm font-medium bg-black/60 backdrop-blur-md px-4 py-2 rounded-full inline-block border border-white/10 shadow-lg">
                  Position receipt within frame
                </p>
              </div>
            </div>
          </div>
          <div className="flex-1 bg-black/50 pb-36"></div>
        </div>

        {cameraError && (
          <div className="absolute inset-x-6 top-24 z-40 bg-black/90 backdrop-blur-md p-4 rounded-2xl border border-red-500/30 text-center">
            <p className="text-xs text-slate-300 mb-3">{cameraError}</p>
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => nativeCameraRef.current?.click()}
                className="px-4 py-2 bg-[#0f52ba] text-white rounded-full text-xs font-semibold cursor-pointer"
              >
                Snap Photo with Camera App
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-slate-800 text-white rounded-full text-xs font-semibold cursor-pointer"
              >
                Gallery
              </button>
            </div>
          </div>
        )}
      </main>

      <canvas ref={canvasRef} className="hidden" />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleGalleryUpload}
      />
      <input
        ref={nativeCameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleGalleryUpload}
      />

      {/* Bottom Controls Area */}
      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-black/95 to-transparent pt-10 pb-8 px-6 z-30 pb-safe">
        {/* Document Type Selector Pill */}
        <div className="flex justify-center gap-2 mb-6">
          <button
            onClick={() => setDocType('receipt')}
            className={`px-5 py-1.5 rounded-full font-['Work_Sans'] font-semibold text-xs transition-all cursor-pointer ${
              docType === 'receipt'
                ? 'bg-white text-black shadow-md'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Receipt
          </button>
          <button
            onClick={() => setDocType('invoice')}
            className={`px-5 py-1.5 rounded-full font-['Work_Sans'] font-semibold text-xs transition-all cursor-pointer ${
              docType === 'invoice'
                ? 'bg-white text-black shadow-md'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Invoice
          </button>
        </div>

        {/* Capture Buttons */}
        <div className="flex items-center justify-between max-w-sm mx-auto">
          {/* Gallery Button */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center gap-1 w-16 h-16 rounded-full hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-white text-2xl">photo_library</span>
            <span className="text-[11px] text-white/80 font-medium">Gallery</span>
          </button>

          {/* Main Shutter Button */}
          {capturedPreview ? (
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCapturedPreview(null)}
                className="px-4 py-2.5 bg-slate-800 text-white rounded-full text-xs font-semibold cursor-pointer"
              >
                Retake
              </button>
              <button
                onClick={handleConfirmPhoto}
                className="px-6 py-2.5 bg-[#6bfe9c] text-[#003c90] rounded-full text-xs font-bold shadow-lg cursor-pointer"
              >
                Use Photo
              </button>
            </div>
          ) : (
            <div className="relative flex items-center justify-center">
              <div className="absolute w-20 h-20 rounded-full border-4 border-white/40"></div>
              <button
                onClick={handleTakeSnap}
                className="w-16 h-16 rounded-full bg-white hover:bg-slate-100 active:scale-90 transition-all duration-150 relative z-10 cursor-pointer shadow-lg"
                aria-label="Capture photo"
              />
            </div>
          )}

          {/* Auto Toggle */}
          <button
            onClick={() => setAutoMode(!autoMode)}
            className="flex flex-col items-center justify-center gap-1 w-16 h-16 rounded-full hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
          >
            <span
              className={`material-symbols-outlined text-2xl ${
                autoMode ? 'text-[#6bfe9c]' : 'text-white/60'
              }`}
            >
              auto_awesome
            </span>
            <span
              className={`text-[11px] font-medium ${
                autoMode ? 'text-[#6bfe9c]' : 'text-white/60'
              }`}
            >
              {autoMode ? 'Auto' : 'Manual'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

