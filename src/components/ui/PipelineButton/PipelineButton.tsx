import { cn } from "@/lib/utils/cn";
import { JSX, FC } from "react";
import { ButtonProps } from "./PipelineButton.types";
import { Button as NextUIButton } from "@nextui-org/react";

/**
 * PipelineButton Component
 *
 * @param {ButtonProps} props - Component props
 * @returns JSX.Element
 *
 * @example
 * <PipelineButton>Click me</PipelineButton>
 */

const PipelineButton: FC<ButtonProps> = (props): JSX.Element => {
  /**
   * Remove the variant prop from the props object
   */
  const { buttonVariant, ...rest } = props;

  /**
   * Return the button with the outline
   */
  if (buttonVariant === "gradient") {
    /**
     * Return the button with the blue gradient
     */
    return (
      <NextUIButton
        size="lg"
        {...rest}
        className={cn(
          "bg-gradient-to-r from-sky-400 to-blue-500 text-white hover:from-sky-500 hover:to-blue-600",
          props.className,
        )}
      >
        {props.children}
      </NextUIButton>
    );
  }

  /**
   * Return regular next ui button
   */
  return (
    <NextUIButton size="lg" {...rest}>
      {props.children}
    </NextUIButton>
  );
};

/**
 * Export the component by default
 */
export default PipelineButton;
