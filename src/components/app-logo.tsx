import type { SVGProps } from "react";

const AppLogo = (props: SVGProps<SVGSVGElement>) => (
<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
>
    <path d="M14.5 17.5 3 6V3h3l11.5 11.5" />
    <path d="M12 22v-4" />
    <path d="m7 12-5 5" />
    <path d="M22 12h-4" />
</svg>
);

export default AppLogo;
