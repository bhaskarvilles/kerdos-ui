/**
 * Attachment Components
 * Files attached to a prompt or message, with previews and remove buttons
 */
'use client'
import * as React from 'react'
import { File, FileArchive, FileCode, FileImage, FileText, LoaderCircle, X } from 'lucide-react'
import { cn, formatBytes } from '../lib/utils'

export interface AttachmentFile {
  /** Stable key */
  id: string
  name: string
  /** MIME type, used for the icon and image previews */
  type?: string
  /** Size in bytes */
  size?: number
  /** Image preview URL, for example from URL.createObjectURL */
  url?: string
}

function iconFor(file: AttachmentFile): React.ElementType {
  const type = file.type ?? ''
  const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
  if (type.startsWith('image/')) return FileImage
  if (/zip|tar|gzip|compressed/.test(type) || ['zip', 'tar', 'gz', 'tgz', '7z'].includes(ext)) return FileArchive
  if (['ts', 'tsx', 'js', 'jsx', 'py', 'go', 'rs', 'java', 'json', 'css', 'html', 'sh', 'yml', 'yaml'].includes(ext))
    return FileCode
  if (type.startsWith('text/') || type === 'application/pdf' || ['md', 'txt', 'pdf', 'doc', 'docx'].includes(ext)) return FileText
  return File
}

/** A wrapping list of attachments */
export const Attachments = React.forwardRef<HTMLUListElement, React.HTMLAttributes<HTMLUListElement>>(
  ({ className, ...props }, ref) => (
    <ul ref={ref} aria-label="Attachments" className={cn('flex flex-wrap gap-2', className)} {...props} />
  )
)
Attachments.displayName = 'Attachments'

export interface AttachmentProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, 'onError'> {
  file: AttachmentFile
  /** Shows a remove button */
  onRemove?: () => void
  /** Shows a spinner, for files still uploading */
  uploading?: boolean
  /** Error text, for example "Too large" */
  error?: string
}

/**
 * One attachment chip. Images show a thumbnail.
 *
 * @example
 * ```tsx
 * <Attachments>
 *   {files.map((f) => <Attachment key={f.id} file={f} onRemove={() => remove(f.id)} />)}
 * </Attachments>
 * ```
 */
export const Attachment = React.forwardRef<HTMLLIElement, AttachmentProps>(
  ({ file, onRemove, uploading = false, error, className, ...props }, ref) => {
    const Icon = iconFor(file)
    const isImage = Boolean(file.url && file.type?.startsWith('image/'))
    const meta = error ?? (uploading ? 'Uploading...' : file.size !== undefined ? formatBytes(file.size, 1) : undefined)
    return (
      <li
        ref={ref}
        data-error={error ? '' : undefined}
        className={cn(
          'relative flex max-w-[16rem] items-center gap-2 rounded-lg border bg-card py-1.5 pl-1.5 text-card-foreground',
          onRemove ? 'pr-8' : 'pr-3',
          error && 'border-destructive/60',
          className
        )}
        {...props}
      >
        {isImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={file.url} alt="" className="h-9 w-9 shrink-0 rounded-md object-cover" />
        ) : (
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-muted">
            {uploading ? (
              <LoaderCircle className="h-4 w-4 animate-spin text-muted-foreground motion-reduce:animate-none" aria-hidden="true" />
            ) : (
              <Icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            )}
          </span>
        )}
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium" title={file.name}>
            {file.name}
          </span>
          {meta && (
            <span className={cn('block truncate text-xs', error ? 'text-destructive' : 'text-muted-foreground')}>{meta}</span>
          )}
        </span>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${file.name}`}
            className="absolute right-1.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </li>
    )
  }
)
Attachment.displayName = 'Attachment'
