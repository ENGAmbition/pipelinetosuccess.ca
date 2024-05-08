import { cn } from "@/lib/utils/cn";
import { JSX, FC, DetailedHTMLProps, HTMLAttributes } from "react";
import { HTMLNavbarProps } from "./Navbar.types";
import PipelineLogoLong from "@/components/icons/PipelineLogoLong";
import { PipelineButton } from "../PipelineButton";
import { Link, LinkProps } from "@nextui-org/react";

/**
 * Navbar Component
 *
 * @param {HTMLNavbarProps} props - Component props
 * @returns JSX.Element
 *
 * @example
 * <Navbar />
 */
const Navbar: FC<HTMLNavbarProps> = (props): JSX.Element => {
  const NavbarButton: FC<LinkProps> = (props): JSX.Element => (
    <div className="group relative flex flex-col items-center justify-center px-6 py-2">
      <Link
        {...props}
        className="text-spruce-default z-10 cursor-pointer text-center text-lg group-hover:text-blue-500"
      >
        {props.children}
      </Link>

      <span className="absolute z-0 h-full w-0 rounded-lg bg-gray-100 duration-300 ease-in-out group-hover:w-full"></span>
    </div>
  );

  return (
    <nav
      {...props}
      className={cn(
        "fixed left-0 top-0 z-50 flex w-screen flex-row items-center justify-between bg-white p-2 md:p-4",
        props.className,
      )}
    >
      <div className="flex flex-row items-center justify-start gap-4 pl-4 md:pl-0">
        <PipelineLogoLong className="-my-10" />

        <NavbarButton href="/">Home</NavbarButton>
        <NavbarButton href="/#about">About</NavbarButton>
        <NavbarButton href="/#programs">Programs</NavbarButton>
        <NavbarButton href="/#initiatives">Initiatives</NavbarButton>
        <NavbarButton href="/#updates">Updates</NavbarButton>
      </div>

      <div className="flex flex-row items-center justify-end gap-2">
        <PipelineButton buttonVariant="outlined" as={Link} href="/auth/signin">
          Sign In
        </PipelineButton>
        <PipelineButton
          buttonVariant="blue-gradient"
          as={Link}
          href="/#programs"
        >
          Get Started
        </PipelineButton>
      </div>
    </nav>
  );
};

/**
 * Export the component by default
 */
export default Navbar;
