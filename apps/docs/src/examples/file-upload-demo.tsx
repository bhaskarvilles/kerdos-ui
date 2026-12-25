'use client'
import { FileUpload } from '@kerdosui/react'

// Stands in for a real upload. Replace it with fetch, XHR or your SDK, and call
// onProgress as bytes are sent. Respect `signal` so removing a file cancels it.
function fakeUpload(file: File, { onProgress, signal }: { onProgress: (n: number) => void; signal: AbortSignal }) {
  return new Promise<void>((resolve, reject) => {
    let percent = 0
    const timer = setInterval(() => {
      percent += 10 + Math.random() * 15
      if (file.name.includes('fail') && percent > 50) {
        clearInterval(timer)
        return reject(new Error('Server rejected the file'))
      }
      onProgress(Math.min(percent, 100))
      if (percent >= 100) {
        clearInterval(timer)
        resolve()
      }
    }, 250)
    signal.addEventListener('abort', () => clearInterval(timer))
  })
}

export default function FileUploadDemo() {
  return (
    <div className="w-full max-w-lg">
      <FileUpload
        multiple
        accept="image/*,.pdf"
        maxSize={5 * 1024 * 1024}
        maxFiles={5}
        upload={fakeUpload}
      />
      <p className="mt-3 text-xs text-muted-foreground">
        Try a file with &quot;fail&quot; in its name to see the error and retry.
      </p>
    </div>
  )
}
