import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";

/**
 * HTML Card Props type definition
 */
export type HTMLElementProps = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>;
export interface CardProps {
  title: string;
  content: string;
  icon: ReactNode;
  button?: ReactNode;
}
export type HTMLCardProps = CardProps & HTMLElementProps;
