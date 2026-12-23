'use client';

import React, { useState } from 'react';
import { Check, Copy, MessageCircle, Printer } from 'lucide-react';

export default function ExportActionButtons({ title, resultSummary }: { title: string; resultSummary: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${title}\n${resultSummary}\n${window.location.href}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false); // clipboard blocked by the browser
    }
  };

  const handleShare = () => {
    const text = encodeURIComponent(`*${title}*\n${resultSummary}\n${window.location.href}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank', 'noopener');
  };

  return (
    <div className="grid grid-cols-3 gap-2 print:hidden">
      <button type="button" onClick={handleShare} className="btn-secondary !px-2"><MessageCircle className="h-4 w-4" aria-hidden="true" />WhatsApp</button>
      <button type="button" onClick={handleCopy} className="btn-secondary !px-2">
        {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
        {copied ? 'Copied' : 'Copy'}
      </button>
      <button type="button" onClick={() => window.print()} className="btn-secondary !px-2"><Printer className="h-4 w-4" aria-hidden="true" />Print</button>
    </div>
  );
}
