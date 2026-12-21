import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X, Download, ZoomIn, ZoomOut, ExternalLink } from 'lucide-react';

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

export default function CertificateModal({ certificate, onClose }) {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    setZoom(1);
  }, [certificate?.id]);

  useEffect(() => {
    if (!certificate) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose]);

  const handleZoomIn = () => setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  const handleZoomReset = () => setZoom(1);

  const isPdf = certificate?.fileType === 'pdf';
  const zoomPercent = Math.round(zoom * 100);

  return createPortal(
    <AnimatePresence>
      {certificate && (
        <motion.div
          key="certificate-modal-backdrop"
          className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
        >
          <motion.div
            key={certificate.id}
            className="w-full h-full max-w-6xl max-h-[94vh] rounded-lg bg-[#0d0f17] border border-[#1e2433] shadow-2xl flex flex-col overflow-hidden"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header & Controls Bar */}
            <div className="shrink-0 bg-[#121520] border-b border-[#1e2433] px-3 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              {/* Certificate Info + Mobile Close */}
              <div className="flex items-start justify-between gap-3 min-w-0">
                <div className="min-w-0">
                  <h3
                    id="certificate-modal-title"
                    className="font-lovelo text-sm sm:text-base font-bold text-white tracking-wide truncate"
                  >
                    {certificate.title}
                  </h3>
                  <p className="font-body text-[11px] sm:text-xs text-[#94a3b8] mt-0.5 truncate">
                    Issued: {certificate.issueDate} • Code: <span className="text-white font-medium">{certificate.certCode}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="sm:hidden p-2 rounded bg-[#090a0f] border border-[#1e2433] text-[#cbd5e1] hover:text-white hover:border-[#3b82f6] transition-colors shrink-0 cursor-pointer"
                  aria-label="Close certificate viewer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Action Controls */}
              <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                {/* Zoom Controls */}
                <div className="inline-flex items-center rounded bg-[#090a0f] border border-[#1e2433]">
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    disabled={zoom <= MIN_ZOOM}
                    className="p-2 text-[#cbd5e1] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    aria-label="Zoom out"
                    title="Zoom out"
                  >
                    <ZoomOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleZoomReset}
                    className="px-2 py-1.5 text-[11px] sm:text-xs font-body font-medium text-white border-x border-[#1e2433] hover:text-[#3b82f6] transition-colors min-w-[46px] text-center cursor-pointer"
                    aria-label="Reset zoom to 100%"
                    title="Reset zoom"
                  >
                    {zoomPercent}%
                  </button>
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    disabled={zoom >= MAX_ZOOM}
                    className="p-2 text-[#cbd5e1] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    aria-label="Zoom in"
                    title="Zoom in"
                  >
                    <ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={certificate.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 rounded bg-[#090a0f] border border-[#1e2433] text-[#cbd5e1] hover:text-white hover:border-[#3b82f6] text-xs font-body font-medium transition-colors"
                    aria-label="Open certificate in new tab"
                    title="Open in new tab"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden md:inline">Open</span>
                  </a>

                  <a
                    href={certificate.fileUrl}
                    download={certificate.downloadName}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-[#2563eb] text-white hover:bg-[#1d4ed8] text-xs font-body font-semibold transition-colors shadow-sm"
                    aria-label={`Download ${certificate.title} certificate`}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>

                  <button
                    type="button"
                    onClick={onClose}
                    className="hidden sm:inline-flex p-2 rounded bg-[#090a0f] border border-[#1e2433] text-[#cbd5e1] hover:text-white hover:border-[#3b82f6] transition-colors cursor-pointer"
                    aria-label="Close certificate viewer"
                    title="Close (Esc)"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Scrollable Viewer Content */}
            <div className="flex-1 min-h-0 overflow-auto bg-[#090a0f] p-2 sm:p-4">
              {isPdf ? (
                <div
                  className="mx-auto transition-[width,height] duration-150"
                  style={{
                    width: `${zoomPercent}%`,
                    height: `${zoomPercent}%`,
                    minHeight: zoom <= 1 ? '100%' : undefined,
                  }}
                >
                  <iframe
                    src={`${certificate.fileUrl}#toolbar=0&navpanes=0&view=Fit`}
                    title={`${certificate.title} Certificate PDF`}
                    className="w-full h-full min-h-[60vh] rounded border border-[#1e2433] bg-white"
                  />
                </div>
              ) : (
                <div className="min-h-full w-full flex items-center justify-center">
                  <img
                    src={certificate.fileUrl}
                    alt={`${certificate.title} Certificate`}
                    className="rounded border border-[#1e2433] shadow-lg object-contain transition-all duration-150"
                    style={
                      zoom <= 1
                        ? { width: `${zoomPercent}%`, maxWidth: '100%', maxHeight: '80vh', height: 'auto' }
                        : { width: `${zoomPercent}%`, maxWidth: 'none', height: 'auto' }
                    }
                  />
                </div>
              )}
            </div>

            {/* Subtle Mobile Fallback Hint for PDFs */}
            {isPdf && (
              <div className="md:hidden shrink-0 px-3 py-2 bg-[#121520] border-t border-[#1e2433] text-center text-[11px] font-body text-[#94a3b8]">
                If the preview does not display inline on your mobile browser, tap <strong className="text-[#cbd5e1]">Open</strong> or <strong className="text-[#cbd5e1]">Download</strong> above.
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
