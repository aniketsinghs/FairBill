import React, { useState } from 'react';
import { BillAnalysis } from '../types';
import { DisputeModal } from './DisputeModal';

interface ResultsViewProps {
  analysis: BillAnalysis;
  billImage?: string | null;
  onScanAnother: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({
  analysis,
  billImage,
  onScanAnother,
}) => {
  const [showDisputeModal, setShowDisputeModal] = useState(false);
  const [showOriginalImage, setShowOriginalImage] = useState(false);
  const [filterFlaggedOnly, setFilterFlaggedOnly] = useState(false);

  // Unreadable Edge Case
  if (analysis.isUnreadable) {
    return (
      <div className="w-full max-w-xl mx-auto py-12 px-4 text-center font-['Work_Sans']">
        <div className="w-16 h-16 bg-[#ffe8e8] text-[#ba1a1a] rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="material-symbols-outlined text-3xl">error</span>
        </div>
        <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#091d2e] mb-2">
          Couldn't Read Bill Clearly
        </h2>
        <p className="text-sm text-[#434653] mb-6 max-w-md mx-auto">
          {analysis.unreadableReason ||
            'The uploaded image was too blurry, dark, or not recognizable as a receipt or bill.'}
        </p>

        <div className="bg-white border border-[#d9eaff] rounded-2xl p-5 text-left mb-8 max-w-md mx-auto shadow-sm">
          <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xs text-[#003c90] uppercase tracking-wider mb-2">
            Tips for a clear scan:
          </h3>
          <ul className="text-xs text-[#434653] space-y-1.5 list-disc list-inside">
            <li>Ensure bright lighting without harsh shadows</li>
            <li>Flatten paper receipt before capturing photo</li>
            <li>Make sure line items, prices, and totals are fully in frame</li>
          </ul>
        </div>

        <button
          id="unreadable-retake-btn"
          onClick={onScanAnother}
          className="bg-[#0f52ba] text-white font-semibold text-sm px-6 py-3.5 rounded-full shadow-md hover:opacity-90 active:scale-95 transition-all inline-flex items-center gap-2 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">add_a_photo</span>
          <span>Scan Another Photo</span>
        </button>
      </div>
    );
  }

  const currency = analysis.currency || '$';
  const hasOvercharge = analysis.savingsPotential > 0.009;
  const flaggedCount = analysis.items.filter((i) => i.flagged).length;

  const displayItems = filterFlaggedOnly
    ? analysis.items.filter((i) => i.flagged)
    : analysis.items;

  return (
    <div className="w-full max-w-[1140px] mx-auto px-4 sm:px-6 py-8 space-y-6 font-['Work_Sans']">
      {/* Top Card: Savings Potential or Clean Bill */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#d9eaff] shadow-md shadow-[#003c90]/5 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#e3efff] pb-6 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs uppercase tracking-wider font-bold px-3 py-1 rounded-full bg-[#e3efff] text-[#003c90]">
                {analysis.vendorName || 'Bill Audit'}
              </span>
              <span className="text-xs text-[#434653] font-medium">
                • {analysis.billType || 'Receipt Statement'}
              </span>
            </div>

            {hasOvercharge ? (
              <div>
                <span className="text-xs font-bold text-[#00743a] uppercase tracking-wider block mb-1">
                  Potential Savings Found
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-['Plus_Jakarta_Sans'] text-4xl sm:text-6xl font-extrabold tracking-tight text-[#00743a]">
                    {currency}{analysis.savingsPotential.toFixed(2)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#6bfe9c]/30 rounded-full flex items-center justify-center text-[#00743a]">
                  <span className="material-symbols-outlined text-3xl">verified</span>
                </div>
                <div>
                  <h2 className="font-['Plus_Jakarta_Sans'] text-xl sm:text-2xl font-bold text-[#091d2e]">
                    Audit Complete: Verified Fair
                  </h2>
                  <p className="text-xs text-[#434653]">
                    No overcharges detected. You're paying exactly what you should.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Confidence Badge */}
          <div className="flex items-center gap-2 shrink-0 bg-[#f7f9ff] px-4 py-2 rounded-full border border-[#d9eaff]">
            <span className="material-symbols-outlined text-[#00743a] text-[20px]">
              check_circle
            </span>
            <span className="font-['Work_Sans'] font-semibold text-xs text-[#003c90] capitalize">
              Confidence {analysis.confidence || 'High'}
            </span>
          </div>
        </div>

        {/* Totals Comparison Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-[#f7f9ff] p-4 rounded-2xl border border-[#e3efff]">
            <span className="text-xs text-[#434653] font-medium block mb-1">Total Billed</span>
            <span className="font-['Plus_Jakarta_Sans'] text-xl sm:text-3xl font-bold text-[#091d2e]">
              {currency}{analysis.totalBilled.toFixed(2)}
            </span>
          </div>

          <div className="bg-[#f7f9ff] p-4 rounded-2xl border border-[#e3efff]">
            <span className="text-xs text-[#434653] font-medium block mb-1">Total Expected</span>
            <span className="font-['Plus_Jakarta_Sans'] text-xl sm:text-3xl font-bold text-[#00743a]">
              {currency}{analysis.totalExpected.toFixed(2)}
            </span>
          </div>

          <div className="col-span-2 sm:col-span-1 bg-[#f7f9ff] p-4 rounded-2xl border border-[#e3efff]">
            <span className="text-xs text-[#434653] font-medium block mb-1">Audit Verdict</span>
            <span
              className={`font-['Plus_Jakarta_Sans'] text-xl sm:text-3xl font-bold ${
                flaggedCount > 0 ? 'text-[#ba1a1a]' : 'text-[#00743a]'
              }`}
            >
              {flaggedCount} {flaggedCount === 1 ? 'Issue' : 'Issues'} Found
            </span>
          </div>
        </div>

        {/* Summary Description */}
        {analysis.summary && (
          <div className="bg-[#f7f9ff] p-4 rounded-2xl border border-[#e3efff] text-xs sm:text-sm text-[#091d2e] leading-relaxed flex items-start gap-3">
            <span className="material-symbols-outlined text-[#0f52ba] text-[20px] shrink-0 mt-0.5">
              info
            </span>
            <div>
              <span className="font-bold">Audit Summary: </span>
              {analysis.summary}
            </div>
          </div>
        )}

        {/* Action Button Bar */}
        <div className="mt-6 pt-6 border-t border-[#e3efff] flex flex-col sm:flex-row items-center gap-3">
          {hasOvercharge && (
            <button
              id="generate-dispute-msg-btn"
              onClick={() => setShowDisputeModal(true)}
              className="w-full sm:flex-1 bg-[#0f52ba] text-white font-['Work_Sans'] font-semibold text-base px-6 py-4 rounded-full shadow-md shadow-[#003c90]/20 hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">edit_note</span>
              <span>Draft Dispute Message</span>
            </button>
          )}

          <button
            id="scan-another-bill-btn"
            onClick={onScanAnother}
            className="w-full sm:w-auto bg-[#e3efff] text-[#003c90] font-['Work_Sans'] font-semibold text-sm px-6 py-4 rounded-full hover:bg-[#d1e4fb] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">add_a_photo</span>
            <span>Scan Another Bill</span>
          </button>

          {billImage && (
            <button
              id="toggle-original-bill-btn"
              onClick={() => setShowOriginalImage(!showOriginalImage)}
              className="w-full sm:w-auto bg-white border border-[#c3c6d5] text-[#091d2e] font-['Work_Sans'] font-semibold text-sm px-5 py-4 rounded-full hover:bg-[#f7f9ff] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">image</span>
              <span>{showOriginalImage ? 'Hide Original' : 'View Image'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Collapsible Original Bill Preview */}
      {showOriginalImage && billImage && (
        <div className="bg-white border border-[#d9eaff] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3 text-xs font-bold text-[#091d2e]">
            <span>Original Captured Document</span>
            <button
              onClick={() => setShowOriginalImage(false)}
              className="text-[#003c90] hover:underline"
            >
              Close
            </button>
          </div>
          <div className="max-h-96 overflow-auto rounded-xl bg-[#091d2e]/5 flex items-center justify-center p-2">
            <img src={billImage} alt="Original bill photo" className="max-h-96 object-contain rounded-lg" />
          </div>
        </div>
      )}

      {/* Itemized Line Items List */}
      <section className="bg-white border border-[#d9eaff] rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e3efff] pb-4">
          <div>
            <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#091d2e]">
              Itemized Line Items ({analysis.items.length})
            </h3>
            <p className="text-xs text-[#434653]">
              Extracted line items, quantities, and audit status flags
            </p>
          </div>

          {flaggedCount > 0 && (
            <div className="flex items-center gap-2">
              <button
                id="filter-all-items-btn"
                onClick={() => setFilterFlaggedOnly(false)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full transition cursor-pointer ${
                  !filterFlaggedOnly
                    ? 'bg-[#003c90] text-white'
                    : 'bg-[#e3efff] text-[#003c90]'
                }`}
              >
                All ({analysis.items.length})
              </button>
              <button
                id="filter-flagged-items-btn"
                onClick={() => setFilterFlaggedOnly(true)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full transition flex items-center gap-1 cursor-pointer ${
                  filterFlaggedOnly
                    ? 'bg-[#ba1a1a] text-white'
                    : 'bg-[#ffe8e8] text-[#ba1a1a]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">warning</span>
                <span>Discrepancies ({flaggedCount})</span>
              </button>
            </div>
          )}
        </div>

        {/* Item List */}
        <div className="space-y-3">
          {displayItems.length === 0 ? (
            <p className="text-xs text-[#8b8e9d] text-center py-6">No items match filter.</p>
          ) : (
            displayItems.map((item, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-2xl border transition-all ${
                  item.flagged
                    ? 'bg-[#fff5f5] border-[#ffb4ab]'
                    : 'bg-[#f7f9ff] border-[#e3efff]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {item.flagged ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#ffe8e8] text-[#ba1a1a] border border-[#ffb4ab]">
                          <span className="material-symbols-outlined text-[14px]">warning</span>
                          FLAGGED
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#e6f9ed] text-[#00743a]">
                          <span className="material-symbols-outlined text-[14px]">check</span>
                          VERIFIED
                        </span>
                      )}
                      <span className="font-['Plus_Jakarta_Sans'] font-bold text-sm text-[#091d2e]">
                        {item.description}
                      </span>
                    </div>

                    <div className="text-xs text-[#434653] flex items-center gap-4 mt-1">
                      <span>Qty: <strong>{item.quantity || 1}</strong></span>
                      <span>
                        Unit Price: <strong>{currency}{(item.unitPrice || 0).toFixed(2)}</strong>
                      </span>
                    </div>

                    {item.flagged && item.flagReason && (
                      <div className="mt-3 text-xs font-medium text-[#ba1a1a] bg-[#ffe8e8] p-3 rounded-xl border border-[#ffb4ab] flex items-start gap-2">
                        <span className="material-symbols-outlined text-[18px] shrink-0">error</span>
                        <span>{item.flagReason}</span>
                      </div>
                    )}
                  </div>

                  <div className="text-right shrink-0">
                    <span
                      className={`font-['Plus_Jakarta_Sans'] font-bold text-base ${
                        item.flagged ? 'text-[#ba1a1a]' : 'text-[#091d2e]'
                      }`}
                    >
                      {currency}{(item.lineTotal || 0).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Dispute Modal */}
      {showDisputeModal && (
        <DisputeModal analysis={analysis} onClose={() => setShowDisputeModal(false)} />
      )}
    </div>
  );
};

