/**
 * FileUpload Component
 * A drag and drop zone with file validation, image previews and upload progress
 */
'use client'

import * as React from 'react'
import { AlertCircle, CheckCircle2, File as FileIcon, RotateCw, UploadCloud, X } from 'lucide-react'
import { cn, formatBytes } from '../lib/utils'
import { Button } from './button'
import { Progress } from './progress'

export type FileStatus = 'pending' | 'uploading' | 'done' | 'error'

export interface FileItem {
  /** Stable id for the entry */
  id: string
  file: File
  status: FileStatus
  /** 0 to 100 */
  progress: number
  /** Why the upload failed */
  error?: string
  /** Object URL for image files */
  previewUrl?: string
}

export interface FileRejection {
  file: File
  reason: 'type' | 'size' | 'count' | 'duplicate'
  message: string
}

export interface ValidateOptions {
  /** Comma separated list like "image/*,.pdf,application/zip" */
  accept?: string
  /** Largest allowed size in bytes */
  maxSize?: number
}

/** Does a file match an `accept` string such as "image/*,.pdf"? */
export function matchesAccept(file: Pick<File, 'name' | 'type'>, accept?: string): boolean {
  if (!accept || !accept.trim()) return true
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  return accept
    .split(',')
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) => {
      if (rule.startsWith('.')) return name.endsWith(rule)
      if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1))
      return type === rule
    })
}

/** Check one file against type and size rules. Returns a rejection, or null when it is fine. */
export function validateFile(file: File, { accept, maxSize }: ValidateOptions = {}): FileRejection | null {
  if (!matchesAccept(file, accept)) {
    return { file, reason: 'type', message: `${file.name} is not an accepted file type.` }
  }
  if (maxSize !== undefined && file.size > maxSize) {
    return { file, reason: 'size', message: `${file.name} is larger than ${formatBytes(maxSize, 0)}.` }
  }
  return null
}

export interface UploadContext {
  /** Report progress from 0 to 100 */
  onProgress: (percent: number) => void
  /** Aborted when the user removes the file */
  signal: AbortSignal
}

export interface FileUploadProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /**
   * Accepted types, like the `accept` attribute of an input
   * @example "image/*,.pdf"
   */
  accept?: string
  /**
   * Allow choosing more than one file
   * @default false
   */
  multiple?: boolean
  /** Largest size per file in bytes */
  maxSize?: number
  /** Largest number of files in the list */
  maxFiles?: number
  /** Files in the list (controlled) */
  value?: FileItem[]
  /** Called when the list changes */
  onValueChange?: (files: FileItem[]) => void
  /** Called with the files that passed validation */
  onFilesAccepted?: (files: File[]) => void
  /** Called with the files that were turned away and why */
  onFilesRejected?: (rejections: FileRejection[]) => void
  /**
   * Upload one file. Report progress with `ctx.onProgress`. Throw or reject to mark it failed.
   * Without this the component only collects files and you upload them yourself.
   */
  upload?: (file: File, ctx: UploadContext) => Promise<void>
  /** Disable the drop zone */
  disabled?: boolean
  /** Main text in the drop zone */
  label?: string
  /** Smaller text under the label */
  description?: string
}

let counter = 0
const newId = () => `file-${Date.now().toString(36)}-${(counter++).toString(36)}`

/**
 * File upload
 *
 * @example
 * ```tsx
 * <FileUpload
 *   accept="image/*"
 *   multiple
 *   maxSize={5 * 1024 * 1024}
 *   upload={async (file, { onProgress, signal }) => { ... }}
 * />
 * ```
 */
export const FileUpload = React.forwardRef<HTMLDivElement, FileUploadProps>(
  (
    {
      accept,
      multiple = false,
      maxSize,
      maxFiles,
      value,
      onValueChange,
      onFilesAccepted,
      onFilesRejected,
      upload,
      disabled = false,
      label = 'Drop files here or click to browse',
      description,
      className,
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState<FileItem[]>([])
    const [dragging, setDragging] = React.useState(false)
    const [messages, setMessages] = React.useState<string[]>([])
    const input = React.useRef<HTMLInputElement>(null)
    const controllers = React.useRef(new Map<string, AbortController>())
    const dragDepth = React.useRef(0)
    const files = value ?? inner

    // Always read the latest list inside async upload callbacks
    const filesRef = React.useRef(files)
    filesRef.current = files
    const controlled = value !== undefined
    const apply = React.useCallback(
      (updater: (current: FileItem[]) => FileItem[]) => {
        const next = updater(filesRef.current)
        filesRef.current = next
        if (!controlled) setInner(next)
        onValueChange?.(next)
      },
      [controlled, onValueChange]
    )
    const patch = React.useCallback(
      (id: string, changes: Partial<FileItem>) =>
        apply((list) => list.map((item) => (item.id === id ? { ...item, ...changes } : item))),
      [apply]
    )

    const runUpload = React.useCallback(
      async (item: FileItem) => {
        if (!upload) return
        const controller = new AbortController()
        controllers.current.set(item.id, controller)
        patch(item.id, { status: 'uploading', progress: 0, error: undefined })
        try {
          await upload(item.file, {
            signal: controller.signal,
            onProgress: (percent) => patch(item.id, { progress: Math.max(0, Math.min(100, percent)) }),
          })
          if (!controller.signal.aborted) patch(item.id, { status: 'done', progress: 100 })
        } catch (error) {
          if (!controller.signal.aborted) {
            patch(item.id, { status: 'error', error: error instanceof Error ? error.message : 'Upload failed' })
          }
        } finally {
          controllers.current.delete(item.id)
        }
      },
      [upload, patch]
    )

    const addFiles = (incoming: File[]) => {
      if (disabled || incoming.length === 0) return
      const rejections: FileRejection[] = []
      const accepted: File[] = []
      let room = maxFiles === undefined ? Infinity : maxFiles - filesRef.current.length
      const candidates = multiple ? incoming : incoming.slice(0, 1)
      if (!multiple && incoming.length > 1) {
        for (const file of incoming.slice(1)) {
          rejections.push({ file, reason: 'count', message: `Only one file is allowed. ${file.name} was skipped.` })
        }
      }
      for (const file of candidates) {
        const problem = validateFile(file, { accept, maxSize })
        if (problem) rejections.push(problem)
        else if (filesRef.current.some((f) => f.file.name === file.name && f.file.size === file.size)) {
          rejections.push({ file, reason: 'duplicate', message: `${file.name} was already added.` })
        } else if (room <= 0) {
          rejections.push({ file, reason: 'count', message: `You can add up to ${maxFiles} files. ${file.name} was skipped.` })
        } else {
          accepted.push(file)
          room--
        }
      }

      const items: FileItem[] = accepted.map((file) => ({
        id: newId(),
        file,
        status: 'pending',
        progress: 0,
        previewUrl: file.type.startsWith('image/') && typeof URL.createObjectURL === 'function' ? URL.createObjectURL(file) : undefined,
      }))
      if (items.length) {
        // A single-file zone replaces what was there
        apply((list) => (multiple ? [...list, ...items] : items))
        onFilesAccepted?.(accepted)
        items.forEach((item) => void runUpload(item))
      }
      setMessages(rejections.map((r) => r.message))
      if (rejections.length) onFilesRejected?.(rejections)
    }

    const remove = (item: FileItem) => {
      controllers.current.get(item.id)?.abort()
      if (item.previewUrl) URL.revokeObjectURL(item.previewUrl)
      apply((list) => list.filter((f) => f.id !== item.id))
    }

    // Release object URLs and cancel uploads on unmount
    React.useEffect(
      () => () => {
        controllers.current.forEach((c) => c.abort())
        filesRef.current.forEach((f) => f.previewUrl && URL.revokeObjectURL(f.previewUrl))
      },
      []
    )

    const open = () => !disabled && input.current?.click()

    return (
      <div ref={ref} className={cn('w-full space-y-3', className)} {...props}>
        <div
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-disabled={disabled}
          data-dragging={dragging || undefined}
          onClick={open}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              open()
            }
          }}
          onDragEnter={(event) => {
            event.preventDefault()
            dragDepth.current++
            if (!disabled) setDragging(true)
          }}
          onDragOver={(event) => event.preventDefault()}
          onDragLeave={() => {
            dragDepth.current = Math.max(0, dragDepth.current - 1)
            if (dragDepth.current === 0) setDragging(false)
          }}
          onDrop={(event) => {
            event.preventDefault()
            dragDepth.current = 0
            setDragging(false)
            addFiles(Array.from(event.dataTransfer?.files ?? []))
          }}
          className={cn(
            'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-6 py-10 text-center transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring',
            dragging ? 'border-primary bg-primary/5' : 'border-input hover:bg-accent/40',
            disabled && 'cursor-not-allowed opacity-50 hover:bg-transparent'
          )}
        >
          <UploadCloud className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
          <p className="text-sm font-medium">{label}</p>
          {(description || accept || maxSize) && (
            <p className="text-xs text-muted-foreground">
              {description ??
                [accept && `Accepts ${accept}`, maxSize && `up to ${formatBytes(maxSize, 0)} each`].filter(Boolean).join(', ')}
            </p>
          )}
          <input
            ref={input}
            type="file"
            hidden
            tabIndex={-1}
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            data-slot="file-input"
            // The input sits inside the drop zone. Without this its click would bubble up and call open() again.
            onClick={(event) => event.stopPropagation()}
            onChange={(event) => {
              addFiles(Array.from(event.target.files ?? []))
              event.target.value = ''
            }}
          />
        </div>

        <div aria-live="polite" className="text-sm text-destructive">
          {messages.map((message) => (
            <p key={message}>{message}</p>
          ))}
        </div>

        {files.length > 0 && (
          <ul className="space-y-2" aria-label="Selected files">
            {files.map((item) => (
              <li key={item.id} className="flex items-center gap-3 rounded-lg border p-3" data-status={item.status}>
                {item.previewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.previewUrl} alt="" className="h-10 w-10 shrink-0 rounded-md object-cover" />
                ) : (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                    <FileIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatBytes(item.file.size)}
                    {item.status === 'error' && item.error ? (
                      <span className="text-destructive"> · {item.error}</span>
                    ) : null}
                  </p>
                  {item.status === 'uploading' && (
                    <Progress value={item.progress} className="mt-2 h-1.5" aria-label={`Uploading ${item.file.name}`} />
                  )}
                </div>
                {item.status === 'done' && <CheckCircle2 className="h-4 w-4 shrink-0 text-green-700 dark:text-green-400" aria-label="Uploaded" />}
                {item.status === 'error' && (
                  <>
                    <AlertCircle className="h-4 w-4 shrink-0 text-destructive" aria-label="Upload failed" />
                    {upload && (
                      <Button type="button" variant="ghost" size="icon" className="h-8 w-8" aria-label={`Retry ${item.file.name}`} onClick={() => void runUpload(item)}>
                        <RotateCw className="h-4 w-4" />
                      </Button>
                    )}
                  </>
                )}
                <Button type="button" variant="ghost" size="icon" className="h-8 w-8" aria-label={`Remove ${item.file.name}`} onClick={() => remove(item)}>
                  <X className="h-4 w-4" />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }
)
FileUpload.displayName = 'FileUpload'
