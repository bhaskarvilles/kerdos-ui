'use client'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@kerdosui/react'

const components = [
  { title: 'Alert Dialog', description: 'A modal that interrupts the user and expects a response.' },
  { title: 'Hover Card', description: 'Preview content available behind a link.' },
  { title: 'Progress', description: 'Shows the completion progress of a task.' },
  { title: 'Tabs', description: 'Layered sections of content, shown one at a time.' },
]

export default function NavigationMenuDemo() {
  return (
    <div className="flex min-h-[320px] w-full justify-center">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[360px] gap-1 p-3">
                <li>
                  <NavigationMenuLink href="#intro" className="block rounded-md p-3 hover:bg-accent focus:bg-accent">
                    <div className="text-sm font-medium">Introduction</div>
                    <p className="text-sm text-muted-foreground">Accessible components you copy into your project.</p>
                  </NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink href="#install" className="block rounded-md p-3 hover:bg-accent focus:bg-accent">
                    <div className="text-sm font-medium">Installation</div>
                    <p className="text-sm text-muted-foreground">How to install and configure Kerdos UI.</p>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Components</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[420px] gap-1 p-3 md:grid-cols-2">
                {components.map((c) => (
                  <li key={c.title}>
                    <NavigationMenuLink href={`#${c.title}`} className="block rounded-md p-3 hover:bg-accent focus:bg-accent">
                      <div className="text-sm font-medium">{c.title}</div>
                      <p className="line-clamp-2 text-sm text-muted-foreground">{c.description}</p>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#docs" className={navigationMenuTriggerStyle()}>
              Documentation
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  )
}
