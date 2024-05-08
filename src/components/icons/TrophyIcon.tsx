import { JSX, FC, SVGProps } from "react";

/**
 * Trophy Icon Component
 *
 * @param {SVGProps<SVGSVGElement>} props - Component props
 * @returns JSX.Element
 *
 * @example
 * <PeerHelpIcon />
 */
const TrophyIcon: FC<SVGProps<SVGSVGElement>> = (props): JSX.Element => (
  <svg
    width="40px"
    height="40px"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M6.74509 4H17.313C17.313 4 16.4323 17.2571 12.029 17.2571C9.87802 17.2571 8.56762 14.0935 7.78986 10.8571C6.9755 7.46844 6.74509 4 6.74509 4Z"
      stroke="#131A1E"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M17.3132 4.0001C17.3132 4.0001 18.2344 3.01742 19 3.00009C20.5 2.96612 20.7773 4.0001 20.7773 4.0001C21.0709 4.60962 21.3057 6.19438 19.8967 7.65724C18.4876 9.12009 16.9103 10.4001 16.2684 10.8572"
      stroke="#131A1E"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6.74527 4.0001C6.74527 4.0001 5.78547 3.00623 4.99995 3.0001C3.49995 2.98839 3.22264 4.0001 3.22264 4.0001C2.92908 4.60962 2.69424 6.19439 4.1033 7.65724C5.51235 9.1201 7.14823 10.4001 7.79004 10.8572"
      stroke="#131A1E"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.50649 19.9999C8.50649 18.1714 12.0291 17.2571 12.0291 17.2571C12.0291 17.2571 15.5518 18.1714 15.5518 19.9999H8.50649Z"
      stroke="#131A1E"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default TrophyIcon;
