import { ButtonProps as NextUIButtonProps } from "@nextui-org/react";

export type ButtonVariant = "gradient";

export type ButtonProps = NextUIButtonProps & {
  buttonVariant?: ButtonVariant;
};
