import { useCallback, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { FaCheck, FaCopy, FaTimes } from 'react-icons/fa'
import { client, company, shareBaseUrl } from '../data/proposal'

interface ShareQrPanelProps {
  url: string
  slideLabel: string
  onClose: () => void
  fluid?: boolean
}

export function ShareQrPanel({
  url,
  slideLabel,
  onClose,
  fluid = false,
}: ShareQrPanelProps) {
  const [copied, setCopied] = useState(false)

  const copyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Fallback for older browsers
      window.prompt('Copy this link', url)
    }
  }, [url])

  return (
    <div
      className="absolute inset-0 z-[70] flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Share presentation QR code"
      onClick={onClose}
    >
      <div
        className={`relative w-full overflow-hidden rounded-card bg-white text-navy shadow-elevated ${
          fluid ? 'max-w-sm' : 'max-w-md'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              View on phone
            </p>
            <h3 className="mt-1 text-xl font-bold tracking-tight">
              Scan to open the deck
            </h3>
            <p className="mt-1 text-sm text-slate">
              {client.name} · {slideLabel}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close share panel"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition hover:bg-panel hover:text-navy"
          >
            <FaTimes />
          </button>
        </div>

        <div className="flex flex-col items-center px-6 py-7">
          <div className="rounded-card border border-border bg-white p-4 shadow-card">
            <QRCodeSVG
              value={url}
              size={fluid ? 196 : 220}
              level="M"
              includeMargin={false}
              bgColor="#FFFFFF"
              fgColor="#17304D"
            />
          </div>

          <p className="mt-5 max-w-[280px] text-center text-sm leading-relaxed text-slate">
            Audience can follow along on their phones. Link opens the live
            presentation at the current slide.
          </p>

          <code className="mt-4 max-w-full truncate rounded-md bg-panel px-3 py-2 text-xs text-navy">
            {url.replace(/^https?:\/\//, '')}
          </code>

          <div className="mt-5 flex w-full flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => void copyLink()}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-navy px-4 py-3 text-sm font-semibold text-white transition hover:bg-navy-deep"
            >
              {copied ? <FaCheck /> : <FaCopy />}
              {copied ? 'Copied' : 'Copy link'}
            </button>
            <a
              href={shareBaseUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center rounded-full border border-border px-4 py-3 text-sm font-semibold text-navy transition hover:bg-panel"
            >
              Open deck
            </a>
          </div>
        </div>

        <div className="border-t border-border bg-panel px-6 py-3 text-center text-[11px] uppercase tracking-[0.16em] text-muted">
          {company.name} · {shareBaseUrl.replace(/^https?:\/\//, '')}
        </div>
      </div>
    </div>
  )
}
