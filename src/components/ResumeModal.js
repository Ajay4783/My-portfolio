import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

const ResumeModal = ({
  isOpen,
  onClose,
  resumeUrl = '/Ajay_Resume.pdf',
  downloadName = 'Ajay_S_Resume.pdf'
}) => {
  const closeButtonRef = useRef(null);
  const previousActiveElement = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    previousActiveElement.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(focusTimer);
      if (previousActiveElement.current instanceof HTMLElement) {
        previousActiveElement.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const modal = (
    <div
      className="resume-modal-overlay"
      onClick={handleBackdropClick}
      role="presentation"
    >
      <style>{`
        .resume-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 12px;
          background: rgba(3, 8, 20, 0.82);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }
        .resume-modal-dialog {
          width: min(960px, 100%);
          max-width: 100%;
          min-width: 0;
          box-sizing: border-box;
          height: min(96vh, 940px);
          height: min(96dvh, 940px);
          max-height: calc(100dvh - 24px);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border-radius: 18px;
          border: 1px solid rgba(0, 210, 255, 0.25);
          background: linear-gradient(180deg, rgba(13, 22, 38, 0.97) 0%, rgba(7, 12, 22, 0.99) 100%);
          box-shadow: 0 24px 70px rgba(0, 0, 0, 0.65), inset 0 0 0 1px rgba(255, 255, 255, 0.03);
          color: #f8f9fa;
        }
        .resume-modal-header {
          flex: 0 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 0.9rem 1.25rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.03);
        }
        .resume-modal-title-icon {
          color: #00d2ff;
          font-size: 1.35rem;
          filter: drop-shadow(0 0 8px rgba(0, 210, 255, 0.45));
        }
        .resume-modal-icon-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          padding: 0;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(255, 255, 255, 0.05);
          color: #f8f9fa;
          transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }
        .resume-modal-icon-btn:hover,
        .resume-modal-icon-btn:focus-visible {
          background: rgba(0, 210, 255, 0.16);
          border-color: rgba(0, 210, 255, 0.6);
          color: #00d2ff;
          outline: none;
        }
        .resume-modal-body {
          flex: 1 1 auto;
          min-height: 0;
          display: flex;
          padding: 1rem;
          overflow-y: auto;
          background: rgba(0, 0, 0, 0.24);
        }
        .resume-modal-desktop-preview {
          display: flex;
          flex: 1 1 auto;
          min-height: 0;
          width: 100%;
        }
        .resume-modal-frame {
          display: block;
          width: 100%;
          height: 100%;
          min-height: 320px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 12px;
          background: #111827;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
        }
        .resume-modal-mobile-fallback {
          display: none;
        }
        .resume-modal-footer {
          flex: 0 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.75rem;
          padding: 0.85rem 1.25rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.03);
        }
        .resume-modal-footer .btn,
        .resume-modal-mobile-fallback .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          min-width: 0;
          white-space: normal;
        }
        .resume-modal-footer-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          min-width: 0;
        }
        .resume-modal-footer .btn i,
        .resume-modal-mobile-fallback .btn i {
          margin-right: 0 !important;
        }
        @media (max-width: 767.98px) {
          .resume-modal-overlay {
            padding: 8px;
          }
          .resume-modal-dialog {
            height: auto;
            max-height: calc(100vh - 16px);
            max-height: calc(100dvh - 16px);
            border-radius: 14px;
          }
          .resume-modal-desktop-preview {
            display: none;
          }
          .resume-modal-mobile-fallback {
            display: flex;
            flex: 1 1 auto;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 1rem;
            width: 100%;
            padding: 1.25rem 0.75rem;
            text-align: center;
          }
          .resume-modal-mobile-icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 72px;
            height: 72px;
            border-radius: 50%;
            border: 1px solid rgba(0, 210, 255, 0.35);
            background: rgba(0, 210, 255, 0.1);
            color: #00d2ff;
            font-size: 2rem;
          }
          .resume-modal-footer {
            align-items: stretch;
            padding: 0.8rem 1rem;
          }
          .resume-modal-body {
            padding: 0.75rem;
          }
          .resume-modal-footer-actions {
            flex: 1 1 100%;
            flex-wrap: nowrap;
          }
          .resume-modal-footer-actions .btn {
            flex: 1 1 0;
            padding-left: 0.5rem;
            padding-right: 0.5rem;
            font-size: 0.78rem;
          }
          .resume-modal-footer > .btn {
            flex: 1 1 100%;
          }
        }
      `}</style>

      <div
        className="resume-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="resume-modal-header">
          <div className="d-flex align-items-center gap-2">
            <i className="bi bi-file-earmark-pdf-fill resume-modal-title-icon" aria-hidden="true"></i>
            <h5 className="m-0 fw-bold text-light" id="resume-modal-title">Ajay S &mdash; Resume</h5>
          </div>
          <button
            type="button"
            className="resume-modal-icon-btn"
            onClick={onClose}
            aria-label="Close resume preview"
            ref={closeButtonRef}
          >
            <i className="bi bi-x-lg" aria-hidden="true"></i>
          </button>
        </div>

        <div className="resume-modal-body">
          <div className="resume-modal-desktop-preview">
            <iframe
              src={resumeUrl}
              title="Ajay S Resume PDF"
              className="resume-modal-frame"
            />
          </div>

          <div className="resume-modal-mobile-fallback">
            <div className="resume-modal-mobile-icon" aria-hidden="true">
              <i className="bi bi-file-earmark-pdf"></i>
            </div>
            <div>
              <h6 className="fw-bold text-light mb-2">Resume Preview</h6>
              <p className="text-light opacity-75 small mb-0">
                PDF previews can be limited on mobile browsers. Open the resume in a new tab or download a copy.
              </p>
            </div>
            <div className="d-flex flex-column flex-sm-row gap-2 w-100 justify-content-center">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary fw-semibold"
              >
                <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
                Open PDF in New Tab
              </a>
              <a
                href={resumeUrl}
                download={downloadName}
                className="btn btn-outline-light fw-semibold"
              >
                <i className="bi bi-download" aria-hidden="true"></i>
                Download PDF
              </a>
            </div>
          </div>
        </div>

        <div className="resume-modal-footer">
          <div className="resume-modal-footer-actions">
            <a
              href={resumeUrl}
              download={downloadName}
              className="btn btn-outline-light btn-sm fw-semibold"
            >
              <i className="bi bi-download" aria-hidden="true"></i>
              Download PDF
            </a>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm fw-semibold"
            >
              <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
              Open in New Tab
            </a>
          </div>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm text-light fw-semibold"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
};

export default ResumeModal;
