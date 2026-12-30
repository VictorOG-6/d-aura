"use client";

import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Logo } from "@/components/layout/logo";
import CartItems from "@/components/shared/cart-items";
import ProfilePictureModal from "@/components/shared/profile-picture-modal";
import UserAvatar from "@/components/shared/user-avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useCart } from "@/contexts/cart/cart-context";
import { useUserContext } from "@/contexts/user/user-context";
import { useLogout } from "@/hooks/auth/use-logout";
import { NAV_LINKS, SITE_NAME } from "@/lib/site";
import { cn, formatToNaira } from "@/lib/utils";
import { Camera, LogOut, Menu, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const ADMIN_ROLES = new Set(["admin", "staff"]);

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems, totalPrice } = useCart();
  const { user } = useUserContext();
  const { logout, isLoading: isSigningOut } = useLogout();
  const canAccessAdmin = user ? ADMIN_ROLES.has(user.role) : false;
  const [menuOpen, setMenuOpen] = useState(false);
  const [isProfilePictureModalOpen, setIsProfilePictureModalOpen] =
    useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const cartTriggerClassName =
    "relative flex items-center gap-1.5 text-daura-charcoal transition-colors hover:text-daura-burgundy";

  const cartPopoverContent = (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium tracking-[0.08em] text-daura-burgundy uppercase">
          {SITE_NAME} bag
        </h2>
        <span className="text-xs text-daura-muted">
          {totalItems} item{totalItems === 1 ? "" : "s"}
        </span>
      </div>
      <div className="max-h-86 overflow-y-auto pr-1">
        <CartItems compact maxItems={3} />
      </div>
      <div className="flex items-center justify-between border-t border-daura-border pt-3 text-sm">
        <span className="text-daura-muted">Subtotal</span>
        <span className="font-semibold text-daura-charcoal">
          {formatToNaira(totalPrice)}
        </span>
      </div>
      {user ? (
        <Link
          href="/cart"
          className="flex w-full items-center justify-center rounded-sm bg-daura-burgundy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-daura-burgundy-dark"
        >
          View bag
        </Link>
      ) : (
        <Link
          href="/sign-in"
          className="flex w-full items-center justify-center rounded-sm bg-daura-burgundy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-daura-burgundy-dark"
        >
          Sign in
        </Link>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 bg-daura-cream">
      <AnnouncementBar />
      <div className="border-b border-daura-border/60">
        <h2 className="sr-only">Site navigation</h2>
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-4 md:px-8 md:py-5">
          <Logo className="shrink-0" />

          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Primary"
          >
            {NAV_LINKS.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative text-[11px] font-medium tracking-[0.2em] text-daura-charcoal uppercase transition-colors hover:text-daura-burgundy",
                    active && "text-daura-burgundy",
                  )}
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-1 left-0 h-px w-full bg-daura-burgundy" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            {canAccessAdmin && (
              <Link
                href="/admin"
                aria-label="Open admin dashboard"
                className={cn(
                  "hidden text-[11px] tracking-[0.12em] uppercase transition-colors hover:text-daura-burgundy md:inline",
                  pathname.startsWith("/admin")
                    ? "text-daura-burgundy"
                    : "text-daura-charcoal",
                )}
              >
                Admin
              </Link>
            )}

            <Popover>
              <PopoverTrigger
                className={cartTriggerClassName}
                aria-label={`Shopping bag, ${totalItems} items`}
              >
                <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
                <span className="hidden text-[11px] tracking-[0.12em] uppercase sm:inline">
                  Bag ({totalItems})
                </span>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-86 border-daura-border">
                {cartPopoverContent}
              </PopoverContent>
            </Popover>

            {user ? (
              <Popover>
                <PopoverTrigger
                  className="hidden lg:block"
                  aria-label="Open account menu"
                >
                  <UserAvatar
                    name={user.name}
                    seed={user.email}
                    src={user.profile_image_url}
                    className="h-8 w-8 cursor-pointer"
                  />
                </PopoverTrigger>
                <PopoverContent
                  align="end"
                  className="w-64 border-daura-border bg-daura-cream"
                >
                  <div className="flex flex-col items-center">
                    <div className="relative cursor-pointer text-daura-charcoal transition-colors hover:text-daura-burgundy">
                      <UserAvatar
                        name={user.name}
                        seed={user.email}
                        src={user.profile_image_url}
                        className="h-10 w-10"
                      />
                      <button
                        type="button"
                        className="absolute -right-2.5 -bottom-2 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm"
                        onClick={() => setIsProfilePictureModalOpen(true)}
                        aria-label="Edit profile picture"
                      >
                        <Camera size={14} className="text-daura-burgundy" />
                      </button>
                    </div>
                    <div className="mt-2 flex flex-col items-center gap-0.5">
                      <h2 className="text-sm font-medium text-daura-charcoal">
                        Hi! {user.name.split(" ")[0]}
                      </h2>
                      <p className="text-xs text-daura-muted">{user.email}</p>
                    </div>
                    <Link
                      href="/profile"
                      className="mt-3 flex w-full max-w-[11rem] items-center justify-center rounded-sm border border-daura-border bg-white px-2.5 py-1.5 text-sm text-daura-charcoal transition-colors hover:bg-daura-cream"
                    >
                      My profile
                    </Link>
                    <button
                      type="button"
                      onClick={() => logout()}
                      className="my-2 flex cursor-pointer items-center gap-2 text-xs text-red-600 transition-colors hover:text-red-700"
                    >
                      <LogOut size={14} />
                      {isSigningOut ? "Signing out..." : "Sign out"}
                    </button>
                    <div className="flex items-center gap-1.5 text-[10px] text-daura-charcoal">
                      <Link
                        href="/privacy-policy"
                        className="transition-colors hover:text-daura-burgundy"
                      >
                        Privacy policy
                      </Link>
                      <span className="h-0.5 w-0.5 rounded-full bg-daura-charcoal" />
                      <Link
                        href="/terms-of-service"
                        className="transition-colors hover:text-daura-burgundy"
                      >
                        Terms of service
                      </Link>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            ) : (
              <Link href="/sign-in" className="hidden lg:block">
                <span className="inline-flex cursor-pointer items-center justify-center rounded-sm bg-daura-burgundy px-3 py-1.5 text-sm text-white shadow-sm transition-colors hover:bg-daura-burgundy-dark">
                  Sign in
                </span>
              </Link>
            )}

            <button
              type="button"
              className="text-daura-charcoal lg:hidden"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="border-b border-daura-border bg-daura-cream px-4 py-6 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "block text-sm tracking-[0.18em] text-daura-charcoal uppercase",
                      active && "font-semibold text-daura-burgundy",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            {canAccessAdmin && (
              <li>
                <Link
                  href="/admin"
                  className={cn(
                    "block text-sm tracking-[0.18em] uppercase",
                    pathname.startsWith("/admin")
                      ? "font-semibold text-daura-burgundy"
                      : "text-daura-charcoal",
                  )}
                >
                  Admin
                </Link>
              </li>
            )}
            <li className="border-t border-daura-border pt-4">
              <p className="mb-3 text-xs tracking-[0.14em] text-daura-muted uppercase">
                Your bag ({totalItems})
              </p>
              <div className="mb-4 max-h-64 overflow-y-auto">
                <CartItems compact maxItems={5} />
              </div>
              <div className="mb-4 flex items-center justify-between text-sm">
                <span className="text-daura-muted">Subtotal</span>
                <span className="font-semibold text-daura-charcoal">
                  {formatToNaira(totalPrice)}
                </span>
              </div>
              <Link
                href={user ? "/cart" : "/sign-in"}
                className="flex w-full items-center justify-center rounded-sm bg-daura-burgundy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-daura-burgundy-dark"
              >
                {user ? "View bag" : "Sign in to checkout"}
              </Link>
            </li>
            <li className="border-t border-daura-border pt-4">
              {user ? (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <UserAvatar
                      name={user.name}
                      seed={user.email}
                      src={user.profile_image_url}
                      className="h-10 w-10"
                    />
                    <div>
                      <p className="text-sm font-medium text-daura-charcoal">
                        {user.name.split(" ")[0]}
                      </p>
                      <p className="text-xs text-daura-muted">{user.email}</p>
                    </div>
                  </div>
                  <Link
                    href="/profile"
                    className="block text-sm tracking-[0.18em] text-daura-charcoal uppercase"
                  >
                    My profile
                  </Link>
                  <button
                    type="button"
                    onClick={() => logout()}
                    className="flex items-center gap-2 text-sm text-red-600"
                  >
                    <LogOut size={14} />
                    {isSigningOut ? "Signing out..." : "Sign out"}
                  </button>
                </div>
              ) : (
                <Link
                  href="/sign-in"
                  className="inline-flex rounded-sm bg-daura-burgundy px-4 py-2 text-sm font-medium text-white"
                >
                  Sign in
                </Link>
              )}
            </li>
          </ul>
        </nav>
      )}

      {user ? (
        <ProfilePictureModal
          isOpen={isProfilePictureModalOpen}
          onClose={() => setIsProfilePictureModalOpen(false)}
        />
      ) : null}
    </header>
  );
}