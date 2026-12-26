'use client'
import { BadgeCheck, Bell, ChevronRight, Shield } from 'lucide-react'
import { Badge, Button, Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemSeparator, ItemTitle, Switch } from '@kerdosui/react'

export default function ItemDemo() {
  return (
    <ItemGroup className="w-full max-w-md gap-3">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <Shield />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Security alerts</ItemTitle>
          <ItemDescription>Get notified about sign-ins from new devices.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Switch aria-label="Security alerts" defaultChecked />
        </ItemActions>
      </Item>
      <Item variant="muted" size="sm">
        <ItemMedia variant="icon">
          <BadgeCheck />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Your profile has been verified</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            View
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" asChild>
        <a href="#notifications">
          <ItemMedia variant="icon">
            <Bell />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>
              Notifications <Badge variant="secondary">3 new</Badge>
            </ItemTitle>
            <ItemDescription>Choose what you want to hear about.</ItemDescription>
          </ItemContent>
          <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
        </a>
      </Item>
      <ItemSeparator />
    </ItemGroup>
  )
}
