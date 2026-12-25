/**
 * Settings Page Block
 * Profile, notification and appearance settings in tabs
 */
'use client'

import * as React from 'react'
import { CheckCircle2 } from 'lucide-react'
import {
  Alert,
  AlertDescription,
  Avatar,
  AvatarFallback,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  useKerdosTheme,
  type ThemeMode,
  type ThemeName,
} from '@kerdosui/react'

const notifications = [
  { id: 'mentions', title: 'Mentions', description: 'When someone mentions you in a comment.', defaultChecked: true },
  { id: 'releases', title: 'Product updates', description: 'News about new features and releases.', defaultChecked: false },
  { id: 'security', title: 'Security alerts', description: 'Sign-ins from new devices. Recommended.', defaultChecked: true },
]

export default function SettingsPage() {
  const { theme, mode, setTheme, setMode } = useKerdosTheme()
  const [saved, setSaved] = React.useState(false)

  function save(event: React.FormEvent) {
    event.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="w-full max-w-2xl space-y-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
        <p className="text-sm text-muted-foreground">Manage your account and preferences.</p>
      </div>
      {saved && (
        <Alert variant="success" role="status">
          <CheckCircle2 className="h-4 w-4" />
          <AlertDescription>Your changes were saved.</AlertDescription>
        </Alert>
      )}
      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-4">
          <form onSubmit={save}>
            <Card>
              <CardHeader>
                <CardTitle>Profile</CardTitle>
                <CardDescription>This is how others see you.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="flex items-center gap-4">
                  <Avatar size="lg">
                    <AvatarFallback>AL</AvatarFallback>
                  </Avatar>
                  <Button type="button" variant="outline" size="sm">
                    Change photo
                  </Button>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="settings-name">Name</Label>
                  <Input id="settings-name" defaultValue="Ada Lovelace" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="settings-email">Email</Label>
                  <Input id="settings-email" type="email" defaultValue="ada@example.com" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="settings-bio">Bio</Label>
                  <Textarea id="settings-bio" placeholder="Tell us a little about yourself" />
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit">Save changes</Button>
              </CardFooter>
            </Card>
          </form>
        </TabsContent>

        <TabsContent value="notifications" className="mt-4">
          <form onSubmit={save}>
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Choose what we email you about.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-5">
                {notifications.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <Label htmlFor={`notify-${item.id}`}>{item.title}</Label>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <Switch id={`notify-${item.id}`} defaultChecked={item.defaultChecked} />
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button type="submit">Save preferences</Button>
              </CardFooter>
            </Card>
          </form>
        </TabsContent>

        <TabsContent value="appearance" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Changes apply immediately and are remembered on this device.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="settings-theme">Theme</Label>
                <Select value={theme} onValueChange={(value) => setTheme(value as ThemeName)}>
                  <SelectTrigger id="settings-theme">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {['kerdos', 'obsidian', 'aurelius', 'helios', 'verdant'].map((name) => (
                      <SelectItem key={name} value={name} className="capitalize">
                        {name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="settings-mode">Mode</Label>
                <Select value={mode} onValueChange={(value) => setMode(value as ThemeMode)}>
                  <SelectTrigger id="settings-mode">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
