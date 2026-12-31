import { type ReactNode } from 'react'
import { Card, Heading, Overlay, TextButton } from './ui'

export function TechoDialog({
  title,
  children,
  confirmLabel,
  onConfirm,
  dismissLabel,
  onDismiss,
  onClose,
}: {
  title?: string
  children?: ReactNode
  confirmLabel: string
  onConfirm: () => void
  dismissLabel?: string
  onDismiss?: () => void
  onClose?: () => void
}) {
  return (
    <Overlay>
      <Card className="card-dialog">
        {title ? <Heading as="h2" size="dialog" className="mb-3">{title}</Heading> : null}
        {children}
        <div className="mt-4 flex justify-end gap-3">
          {dismissLabel && onDismiss ? (
            <TextButton onClick={onDismiss}>{dismissLabel}</TextButton>
          ) : null}
          <TextButton onClick={onConfirm}>{confirmLabel}</TextButton>
        </div>
        {onClose ? (
          <button type="button" className="sr-only" onClick={onClose}>
            Close
          </button>
        ) : null}
      </Card>
    </Overlay>
  )
}

export function LoadingOverlay({ visible, label = 'Fetching data' }: { visible: boolean; label?: string }) {
  if (!visible) return null
  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-paper/70">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-ink/20 border-t-ink" />
      <p className="mt-3 text-sm text-ink">{label}</p>
    </div>
  )
}
