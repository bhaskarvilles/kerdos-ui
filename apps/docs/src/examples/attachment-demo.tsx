'use client'

import * as React from 'react'
import { Attachment, Attachments, Button, type AttachmentFile } from '@kerdosui/react'

const initial: AttachmentFile[] = [
  { id: '1', name: 'quarterly-report.pdf', type: 'application/pdf', size: 1_482_000 },
  { id: '2', name: 'layout.tsx', size: 2_310 },
  { id: '3', name: 'screens.zip', size: 48_200_000 },
]

export default function AttachmentDemo() {
  const [files, setFiles] = React.useState(initial)
  return (
    <div className="w-full max-w-xl space-y-3">
      <Attachments>
        {files.map((file) => (
          <Attachment key={file.id} file={file} onRemove={() => setFiles((all) => all.filter((f) => f.id !== file.id))} />
        ))}
        <Attachment file={{ id: 'up', name: 'recording.mp4' }} uploading />
        <Attachment file={{ id: 'err', name: 'dataset.csv' }} error="Larger than 25 MB" />
      </Attachments>
      {files.length < initial.length && (
        <Button variant="outline" size="sm" onClick={() => setFiles(initial)}>
          Reset
        </Button>
      )}
    </div>
  )
}
