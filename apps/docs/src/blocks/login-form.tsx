/**
 * Login Form Block
 * Email and password sign in with validation, a loading state and a social option
 */
'use client'

import * as React from 'react'
import { AlertCircle } from 'lucide-react'
import {
  Alert,
  AlertDescription,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  Label,
  Separator,
} from '@kerdosui/react'

export default function LoginForm() {
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') ?? '')
    const password = String(form.get('password') ?? '')

    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address.')
    if (password.length < 8) return setError('Your password must be at least 8 characters.')

    setError(null)
    setLoading(true)
    // Replace with your sign in call
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setLoading(false)
  }

  return (
    <Card className="w-full max-w-sm">
      <form onSubmit={onSubmit} noValidate>
        <CardHeader>
          <CardTitle className="text-2xl">Sign in</CardTitle>
          <CardDescription>Enter your email and password to access your account.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <div className="grid gap-2">
            <Label htmlFor="login-email">Email</Label>
            <Input id="login-email" name="email" type="email" placeholder="you@company.com" autoComplete="email" />
          </div>
          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="login-password">Password</Label>
              <a href="#" className="text-xs text-muted-foreground underline-offset-4 hover:underline">
                Forgot password?
              </a>
            </div>
            <Input id="login-password" name="password" type="password" autoComplete="current-password" />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="login-remember" />
            <Label htmlFor="login-remember" className="font-normal">
              Remember me
            </Label>
          </div>
          <Button type="submit" loading={loading} className="w-full">
            Sign in
          </Button>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <Separator className="flex-1" />
            or
            <Separator className="flex-1" />
          </div>
          <Button type="button" variant="outline" className="w-full">
            Continue with GitHub
          </Button>
        </CardContent>
        <CardFooter className="justify-center text-sm text-muted-foreground">
          No account?&nbsp;
          <a href="#" className="text-foreground underline-offset-4 hover:underline">
            Sign up
          </a>
        </CardFooter>
      </form>
    </Card>
  )
}
