"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Search, ChevronDown } from "lucide-react";
import { useUser } from "@/contexts/UserContext";
import { AuthDialog } from "@/components/auth/AuthDialog";
import { UserMenu } from "@/components/auth/UserMenu";

export function Header() {
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const { isAuthenticated } = useUser();

  return (
    <header className="w-full bg-white border-b border-gray-200">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100">
        {/* Left - Region Selector */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="text-xs font-medium text-gray-600 p-0 h-auto hover:bg-transparent">
              <span className="mr-1">🇺🇸</span>
              US EDITION
              <ChevronDown className="ml-1 h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>
              <span className="mr-2">🇺🇸</span>
              US Edition
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span className="mr-2">🇬🇧</span>
              UK Edition
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span className="mr-2">🇦🇺</span>
              Australia Edition
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Center - Logo */}
        <div className="text-2xl font-bold tracking-wider text-black">
          WHO WHAT WEAR
        </div>

        {/* Right - Shop & Newsletter & User */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" className="text-xs font-medium text-gray-600 p-0 h-auto hover:bg-transparent">
            SHOP WITH ISA
            <ChevronDown className="ml-1 h-3 w-3" />
          </Button>
          <Button variant="ghost" className="text-xs font-medium text-gray-600 p-0 h-auto hover:bg-transparent">
            📧 NEWSLETTER
          </Button>
          <Button variant="ghost" size="sm" className="p-2">
            <Search className="h-4 w-4" />
          </Button>

          {/* User Authentication */}
          {isAuthenticated ? (
            <UserMenu />
          ) : (
            <Button
              variant="ghost"
              className="text-xs font-medium text-gray-600 p-0 h-auto hover:bg-transparent"
              onClick={() => setAuthDialogOpen(true)}
            >
              登录
            </Button>
          )}
        </div>
      </div>

      {/* Main Navigation */}
      <div className="px-4 py-3">
        <NavigationMenu className="mx-auto">
          <NavigationMenuList className="space-x-8">
            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-sm font-medium text-black hover:text-gray-600 bg-transparent">
                TRENDS
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="w-[400px] p-4">
                  <div className="grid gap-2">
                    <NavigationMenuLink href="/trends" className="block p-2 hover:bg-gray-50 rounded-md">
                      View all Trends
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/trends/spring" className="block p-2 hover:bg-gray-50 rounded-md">
                      Spring
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/trends/summer" className="block p-2 hover:bg-gray-50 rounded-md">
                      Summer
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/trends/fall" className="block p-2 hover:bg-gray-50 rounded-md">
                      Fall
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/trends/winter" className="block p-2 hover:bg-gray-50 rounded-md">
                      Winter
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/trends/runway" className="block p-2 hover:bg-gray-50 rounded-md">
                      Runway
                    </NavigationMenuLink>
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-sm font-medium text-black hover:text-gray-600 bg-transparent">
                OUTFITS
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="w-[400px] p-4">
                  <div className="grid gap-2">
                    <NavigationMenuLink href="/outfits" className="block p-2 hover:bg-gray-50 rounded-md">
                      View all Outfits
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/outfits/airport-style" className="block p-2 hover:bg-gray-50 rounded-md">
                      Airport Style
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/outfits/office" className="block p-2 hover:bg-gray-50 rounded-md">
                      Office
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/outfits/street-style" className="block p-2 hover:bg-gray-50 rounded-md">
                      Street Style
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/outfits/vacation" className="block p-2 hover:bg-gray-50 rounded-md">
                      Vacation
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/outfits/party" className="block p-2 hover:bg-gray-50 rounded-md">
                      Party
                    </NavigationMenuLink>
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-sm font-medium text-black hover:text-gray-600 bg-transparent">
                SHOPPING
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="w-[400px] p-4">
                  <div className="grid gap-2">
                    <NavigationMenuLink href="/shopping" className="block p-2 hover:bg-gray-50 rounded-md">
                      View all Shopping
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/shopping/denim" className="block p-2 hover:bg-gray-50 rounded-md">
                      Denim
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/shopping/dresses" className="block p-2 hover:bg-gray-50 rounded-md">
                      Dresses
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/shopping/handbags" className="block p-2 hover:bg-gray-50 rounded-md">
                      Handbags
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/shopping/shoes" className="block p-2 hover:bg-gray-50 rounded-md">
                      Shoes
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/shopping/luxury" className="block p-2 hover:bg-gray-50 rounded-md">
                      Luxury
                    </NavigationMenuLink>
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-sm font-medium text-black hover:text-gray-600 bg-transparent">
                BEAUTY
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="w-[400px] p-4">
                  <div className="grid gap-2">
                    <NavigationMenuLink href="/beauty" className="block p-2 hover:bg-gray-50 rounded-md">
                      View all Beauty
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/beauty/hair" className="block p-2 hover:bg-gray-50 rounded-md">
                      Hair
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/beauty/skin" className="block p-2 hover:bg-gray-50 rounded-md">
                      Skin
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/beauty/makeup" className="block p-2 hover:bg-gray-50 rounded-md">
                      Makeup
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/beauty/nails" className="block p-2 hover:bg-gray-50 rounded-md">
                      Nails
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/beauty/fragrance" className="block p-2 hover:bg-gray-50 rounded-md">
                      Fragrance
                    </NavigationMenuLink>
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-sm font-medium text-black hover:text-gray-600 bg-transparent">
                LIVING
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="w-[400px] p-4">
                  <div className="grid gap-2">
                    <NavigationMenuLink href="/living" className="block p-2 hover:bg-gray-50 rounded-md">
                      View all Living
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/living/travel" className="block p-2 hover:bg-gray-50 rounded-md">
                      Travel
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/living/home" className="block p-2 hover:bg-gray-50 rounded-md">
                      Home
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/living/wedding" className="block p-2 hover:bg-gray-50 rounded-md">
                      Wedding
                    </NavigationMenuLink>
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink href="/podcast" className="text-sm font-medium text-black hover:text-gray-600">
                PODCAST
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>

      {/* Auth Dialog */}
      <AuthDialog
        open={authDialogOpen}
        onOpenChange={setAuthDialogOpen}
      />
    </header>
  );
}
