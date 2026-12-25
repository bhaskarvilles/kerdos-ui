'use client'
import * as React from 'react'
import { FileUpload, type FileItem } from '@kerdosui/react'

export default function FileUploadSingle() {
  const [files, setFiles] = React.useState<FileItem[]>([])

  return (
    <div className="w-full max-w-lg space-y-3">
      <FileUpload
        accept=".csv"
        maxSize={1024 * 1024}
        label="Choose a CSV file"
        value={files}
        onValueChange={setFiles}
      />
      <p className="text-sm text-muted-foreground">
        {files.length ? `Ready to import ${files[0].file.name}` : 'No file selected'}
      </p>
    </div>
  )
}
