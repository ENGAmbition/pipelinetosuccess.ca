import { ButtonProps as NextUIButtonProps } from "@nextui-org/react";

export type ButtonVariant = "outlined" | "blue-gradient";

export type ButtonProps = NextUIButtonProps & {
  buttonVariant?: ButtonVariant;
};
