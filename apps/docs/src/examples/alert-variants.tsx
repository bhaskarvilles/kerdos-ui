'use client'
import { AlertCircle, CheckCircle2, Info, AlertTriangle } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@kerdosui/react'

export default function AlertVariants() {
  return (
    <div className="grid w-full max-w-lg gap-4">
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>Your session has expired. Please log in again.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <CheckCircle2 className="h-4 w-4" />
        <AlertTitle>Deployed</AlertTitle>
        <AlertDescription>Your changes are live.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Usage at 90%</AlertTitle>
        <AlertDescription>You are close to your monthly token limit.</AlertDescription>
      </Alert>
      <Alert variant="info">
        <Info className="h-4 w-4" />
        <AlertTitle>New model available</AlertTitle>
        <AlertDescription>Switch in settings to try it.</AlertDescription>
      </Alert>
    </div>
  )
}
