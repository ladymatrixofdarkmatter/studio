import type { SVGProps } from "react";

const AppLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M14 9a2 2 0 1 0-4 0" />
    <path d="M12 11.5V14" />
    <path d="M10 14h4" />
    <path d="M17.5 9.5 19 8" />
    <path d="m5 8 1.5 1.5" />
    <path d="M21 12h-1.5" />
    <path d="M4.5 12H3" />
    <path d="m19 16-1.5-1.5" />
    <path d="M6.5 14.5 5 16" />
    <path d="M12 2v1.5" />
    <path d="M12 20.5V22" />
    <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z" />
  </svg>
);

export default AppLogo;
