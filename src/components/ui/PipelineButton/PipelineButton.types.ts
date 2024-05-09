import { ButtonProps as NextUIButtonProps } from "@nextui-org/react";

export type ButtonVariant = "solid" | "blue-gradient";

export type ButtonProps = NextUIButtonProps & {
  buttonVariant?: ButtonVariant;
};
