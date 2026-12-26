import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Share2, X } from 'lucide-react';
import {
  AchievementCardPayload,
  downloadDataUrlPng,
  renderAchievementCardDataUrl,
} from '../utils/cardExporter';

interface AchievementShareModalProps {
  open: boolean;
  payload: AchievementCardPayload | null;
  onClose: () => void;
}

export function AchievementShareModal({ open, payload, onClose }: AchievementShareModalProps) {
  const [dataUrl, setDataUrl] = useState('');

  useEffect(() => {
    if (!open || !payload) {
      setDataUrl('');
      return;
    }
    const url = renderAchievementCardDataUrl(payload);
    setDataUrl(url);
  }, [open, payload]);

  const handleDownload = () => {
    if (!dataUrl || !payload) return;
    const tag = new Date().toISOString().slice(0, 10);
    downloadDataUrlPng(dataUrl, `on-thi-10-thanh-tich-${tag}.png`);
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && payload && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-xl rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#111827] dark:text-white">
                <Share2 className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" />
                <span>Thẻ thành tích</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng"
                className="p-1.5 rounded-lg text-[#6B7280] hover:bg-[#F3F4F6] dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {dataUrl && (
              <div className="overflow-hidden rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#0F172A]">
                <img src={dataUrl} alt={payload.headline} className="w-full h-auto block" />
              </div>
            )}

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] px-4 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-sm font-medium text-[#374151] dark:text-[#CBD5E1] cursor-pointer"
              >
                Đóng
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Tải ảnh PNG</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
