'use client'
import { Terminal } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@kerdosui/react'

export default function AlertDemo() {
  return (
    <Alert className="max-w-lg">
      <Terminal className="h-4 w-4" />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        You can add components to your app using the CLI.
      </AlertDescription>
    </Alert>
  )
}
