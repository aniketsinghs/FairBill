import React, { useState } from 'react';
import { BillAnalysis } from '../types';

interface DisputeModalProps {
  analysis: BillAnalysis;
  onClose: () => void;
}

export const DisputeModal: React.FC<DisputeModalProps> = ({ analysis, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [tone, setTone] = useState<'polite' | 'formal' | 'short'>('polite');

  const flaggedItems = analysis.items.filter((i) => i.flagged);

  const getMessageText = () => {
    const currency = analysis.currency || '$';
    const vendor = analysis.vendorName || 'Vendor';
    const totalBilled = `${currency}${analysis.totalBilled.toFixed(2)}`;
    const totalExpected = `${currency}${analysis.totalExpected.toFixed(2)}`;
    const savings = `${currency}${analysis.savingsPotential.toFixed(2)}`;

    const itemsList = flaggedItems
      .map(
        (item) =>
          `• ${item.description}: ${currency}${item.lineTotal.toFixed(2)} (${item.flagReason || 'Overcharge issue'})`
      )
      .join('\n');

    if (tone === 'short') {
      return `Hi ${vendor} support, I reviewed my recent bill (${totalBilled}) and noticed ${flaggedItems.length} line item issue(s):\n${itemsList}\nThe expected correct total is ${totalExpected}. Please review and issue a credit for ${savings}. Thanks!`;
    }

    if (tone === 'formal') {
      return `Subject: Notice of Invoice Discrepancy & Adjustment Request - Account Statement\n\nTo the Customer Service & Billing Department at ${vendor},\n\nI am contacting you regarding a billing discrepancy on my recent statement totaling ${totalBilled}.\n\nUpon reviewing the itemized breakdown, the following charges were flagged:\n${itemsList}\n\nBased on applicable plan rates and accurate line totals, the expected balance is ${totalExpected}, representing an overcharge of ${savings}.\n\nI respectfully request an adjustment to credit ${savings} back to my account.\n\nSincerely,\n[Your Name]`;
    }

    // Default polite
    return `Subject: Inquiry Regarding Recent Invoice Discrepancies - Acct Statement\n\nDear Billing Department,\n\nI hope this message finds you well. I am writing to respectfully request a review of my recent invoice for ${vendor} totaling ${totalBilled}.\n\nUpon reviewing the itemized charges, I noticed a few entries that seem unclear or may have been applied in error:\n${itemsList}\n\nThe expected total should be ${totalExpected}, which is an overcharge of ${savings}.\n\nCould you please provide clarification on these items or assist in adjusting the balance? I value our continued relationship and want to ensure my account remains accurate.\n\nThank you for your time and assistance in resolving this matter.\n\nBest regards,\n[Your Name]\n[Your Contact Information]`;
  };

  const messageText = analysis.disputeMessage && tone === 'polite' ? analysis.disputeMessage : getMessageText();

  const handleCopy = () => {
    navigator.clipboard.writeText(messageText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto font-['Work_Sans']">
      <div className="w-full max-w-xl bg-white border border-[#d9eaff] rounded-3xl shadow-2xl overflow-hidden my-6">
        {/* Modal Header */}
        <div className="bg-[#f7f9ff] px-6 py-4 flex items-center justify-between border-b border-[#e3efff]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#e3efff] text-[#003c90] flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]">edit_note</span>
            </div>
            <div>
              <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#091d2e]">
                Dispute Message
              </h3>
              <p className="text-xs text-[#434653]">
                Drafted for {analysis.vendorName || 'Billing Department'}
              </p>
            </div>
          </div>
          <button
            id="close-dispute-modal-btn"
            onClick={onClose}
            className="w-9 h-9 text-[#434653] hover:text-[#091d2e] rounded-full hover:bg-[#e3efff] flex items-center justify-center transition cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Tone Selector Tabs */}
          <div className="flex items-center justify-between bg-[#f7f9ff] p-1.5 rounded-full border border-[#e3efff] text-xs font-semibold">
            <button
              id="tone-polite-btn"
              onClick={() => setTone('polite')}
              className={`flex-1 py-2 px-3 rounded-full transition cursor-pointer ${
                tone === 'polite'
                  ? 'bg-[#003c90] text-white shadow-xs'
                  : 'text-[#434653] hover:text-[#003c90]'
              }`}
            >
              Polite & Clear
            </button>
            <button
              id="tone-formal-btn"
              onClick={() => setTone('formal')}
              className={`flex-1 py-2 px-3 rounded-full transition cursor-pointer ${
                tone === 'formal'
                  ? 'bg-[#003c90] text-white shadow-xs'
                  : 'text-[#434653] hover:text-[#003c90]'
              }`}
            >
              Formal Statement
            </button>
            <button
              id="tone-short-btn"
              onClick={() => setTone('short')}
              className={`flex-1 py-2 px-3 rounded-full transition cursor-pointer ${
                tone === 'short'
                  ? 'bg-[#003c90] text-white shadow-xs'
                  : 'text-[#434653] hover:text-[#003c90]'
              }`}
            >
              Short DM
            </button>
          </div>

          {/* Message Text Box */}
          <div className="relative">
            <textarea
              readOnly
              value={messageText}
              className="w-full h-60 p-4 bg-[#f7f9ff] border border-[#d9eaff] rounded-2xl text-xs sm:text-sm text-[#091d2e] font-mono leading-relaxed resize-none focus:outline-none"
            />
          </div>

          {/* Summary Callout */}
          <div className="bg-[#f7f9ff] border border-[#d9eaff] rounded-2xl p-4 text-xs text-[#091d2e] flex items-start gap-3">
            <span className="material-symbols-outlined text-[#0f52ba] text-[20px] shrink-0 mt-0.5">
              auto_awesome
            </span>
            <div>
              <span className="font-bold">Referencing {flaggedItems.length} flagged issue(s):</span>
              <ul className="list-disc list-inside mt-1 text-[11px] text-[#434653] space-y-0.5">
                {flaggedItems.map((item, idx) => (
                  <li key={idx} className="truncate">
                    {item.description} ({analysis.currency}{item.lineTotal.toFixed(2)})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="bg-[#f7f9ff] p-5 border-t border-[#e3efff] flex flex-col sm:flex-row items-center gap-3">
          <button
            id="copy-dispute-msg-btn"
            onClick={handleCopy}
            className="w-full sm:flex-1 bg-[#0f52ba] text-white font-['Work_Sans'] font-semibold text-sm px-6 py-3.5 rounded-full shadow-md hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">
              {copied ? 'check' : 'content_copy'}
            </span>
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Dispute Text'}</span>
          </button>

          <a
            href={`mailto:?subject=${encodeURIComponent(`Billing Discrepancy - ${analysis.vendorName || 'Statement'}`)}&body=${encodeURIComponent(messageText)}`}
            className="w-full sm:flex-1 bg-[#e3efff] text-[#003c90] font-['Work_Sans'] font-semibold text-sm px-6 py-3.5 rounded-full hover:bg-[#d1e4fb] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer text-center"
          >
            <span className="material-symbols-outlined text-[20px]">mail</span>
            <span>Open Email Client</span>
          </a>
        </div>
      </div>
    </div>
  );
};

