// // components/layout/Header.tsx
import Link from "next/link"

import { Logo } from "@/components/shared/Logo"
import { ThemeToggle } from "@/components/layout/ThemeToggle"
import { MobileNav } from "@/components/layout/MobileNav"
import { ServicesMegaMenu } from "@/components/layout/MegaMenu"
import { WorkDropdown } from "@/components/layout/WorkDropdown"
import { ProductsDropdown } from "@/components/layout/ProductsDropdown"
import { ResourcesDropdown } from "@/components/layout/ResourcesDropdown"
import { Button } from "@/components/ui/button"
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"

export function Header(): React.ReactElement {
    return (
        <header
            className="sticky top-0 z-50 bg-background/95 border-b border-border"
            role="banner"
            suppressHydrationWarning
        >
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
                <Link
                    href="/"
                    aria-label="madbrain.dev — Home"
                    className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                    <Logo variant="full" size="sm" />
                </Link>

                <NavigationMenu
                    className="hidden lg:flex"
                    aria-label="Primary navigation"
                >
                    <NavigationMenuList>
                        <ServicesMegaMenu />
                        <WorkDropdown />
                        <ProductsDropdown />
                        <ResourcesDropdown />
                        <NavigationMenuItem>
                            <NavigationMenuLink asChild>
                                <Link
                                    href="/contact"
                                    className={cn(
                                        navigationMenuTriggerStyle(),
                                        "bg-transparent text-sm",
                                    )}
                                >
                                    Contact
                                </Link>
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <NavigationMenuLink asChild>
                                <Link
                                    href="/process"
                                    className={cn(
                                        navigationMenuTriggerStyle(),
                                        "bg-transparent text-sm",
                                    )}
                                >
                                    Process
                                </Link>
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <NavigationMenuLink asChild>
                                <Link
                                    href="/aboutpage"
                                    className={cn(
                                        navigationMenuTriggerStyle(),
                                        "bg-transparent text-sm",
                                    )}
                                >
                                    About page
                                </Link>
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>

                <div className="flex items-center gap-1 sm:gap-2">
                    <div className="hidden lg:flex">
                        <ThemeToggle />
                    </div>
                    <Button
                        asChild
                        size="sm"
                        className="rounded-lg font-medium"
                    >
                        <Link href="/book">Book a call</Link>
                    </Button>
                    <MobileNav />
                </div>
            </div>
        </header>
    )
}
