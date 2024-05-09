import { JSX, FC, useState } from "react";
import PipelineLogoLong from "@/components/icons/PipelineLogoLong";
import { PipelineButton } from "../PipelineButton";
import {
  Navbar as NextUINavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Link,
  LinkProps,
  NavbarProps,
} from "@nextui-org/react";
import { hasAdminPermissions } from "@/lib/utils/permissions";
import { SessionProvider, signOut, useSession } from "next-auth/react";

/**
 * Navbar Component
 *
 * @param {NavbarProps} props - Component props
 * @returns JSX.Element
 *
 * @example
 * <Navbar />
 */
const Navbar: FC<NavbarProps> = (props): JSX.Element => {
  return (
    <SessionProvider>
      <Components {...props} />
    </SessionProvider>
  );
};

function Components(props: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { data: session } = useSession();

  const NavbarButton: FC<LinkProps> = (props): JSX.Element => (
    <div className="group relative flex flex-col items-center justify-center px-6 py-2">
      <Link
        {...props}
        className="text-spruce-default z-10 cursor-pointer text-center text-lg group-hover:text-blue-500"
      >
        {props.children}
      </Link>

      <span className="absolute z-0 h-full w-0 rounded-xl bg-gray-100 duration-300 ease-in-out group-hover:w-full"></span>
    </div>
  );

  return (
    <NextUINavbar
      onMenuOpenChange={setIsMenuOpen}
      position="sticky"
      maxWidth="full"
      height="100px"
      isBlurred={false}
      {...props}
    >
      <NavbarContent justify="start" className="flex flex-row justify-between">
        <NavbarBrand>
          <PipelineLogoLong className="-mx-7 h-12" />
        </NavbarBrand>

        <NavbarMenuItem className="hidden lg:flex">
          <NavbarButton href="/">Home</NavbarButton>
        </NavbarMenuItem>
        <NavbarMenuItem className="hidden lg:flex">
          <NavbarButton href="/#about">About</NavbarButton>
        </NavbarMenuItem>
        <NavbarMenuItem className="hidden lg:flex">
          <NavbarButton href="/#programs">Programs</NavbarButton>
        </NavbarMenuItem>
        <NavbarMenuItem className="hidden lg:flex">
          <NavbarButton href="/#initiatives">Initiatives</NavbarButton>
        </NavbarMenuItem>
        <NavbarMenuItem className="hidden lg:flex">
          <NavbarButton href="/#updates">Updates</NavbarButton>
        </NavbarMenuItem>

        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="sm:hidden"
        />
      </NavbarContent>

      <NavbarContent justify="end" className="hidden sm:flex">
        <NavbarItem>
          {session && hasAdminPermissions(session.user.permissions) ? (
            <PipelineButton as={Link} href="/dashboard">
              Dashboard
            </PipelineButton>
          ) : (
            <PipelineButton as={Link} href="/auth/signin">
              Sign in
            </PipelineButton>
          )}
        </NavbarItem>
        <NavbarItem>
          <PipelineButton buttonVariant="gradient" as={Link} href="/#programs">
            Get Started
          </PipelineButton>
        </NavbarItem>
      </NavbarContent>

      <NavbarMenu>
        <NavbarMenuItem>
          <Link href="/" className="hover:underline">
            Home
          </Link>
        </NavbarMenuItem>
        <NavbarMenuItem>
          <Link href="/#about" className="hover:underline">
            About
          </Link>
        </NavbarMenuItem>
        <NavbarMenuItem>
          <Link href="/#programs" className="hover:underline">
            Programs
          </Link>
        </NavbarMenuItem>
        <NavbarMenuItem>
          <Link href="/#initiatives" className="hover:underline">
            Initiatives
          </Link>
        </NavbarMenuItem>
        <NavbarMenuItem>
          <Link href="/#updates" className="hover:underline">
            Updates
          </Link>
        </NavbarMenuItem>

        <NavbarMenuItem className="mt-4 flex flex-row gap-2">
          {session && hasAdminPermissions(session.user.permissions) ? (
            <PipelineButton as={Link} href="/dashboard" size="md">
              Dashboard
            </PipelineButton>
          ) : (
            <PipelineButton as={Link} href="/auth/signin" size="md">
              Sign in
            </PipelineButton>
          )}

          {session && hasAdminPermissions(session.user.permissions) && (
            <PipelineButton onClick={async () => await signOut()} size="md">
              Sign out
            </PipelineButton>
          )}
        </NavbarMenuItem>
      </NavbarMenu>
    </NextUINavbar>
  );
}

/**
 * Export the component by default
 */
export default Navbar;
