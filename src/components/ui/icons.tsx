import type { SVGProps } from "react";

export function ViberIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 2.75c-4.9 0-8.25 1.6-8.25 7.5 0 3.2 1 5.2 3 6.3v3.7l3-2.55c.75.05 1.5.08 2.25.08 4.9 0 8.25-1.6 8.25-7.53S16.9 2.75 12 2.75Z" />
      <path d="M9.4 7.6c.3-.3.8-.3 1.05.05l.7 1c.2.3.18.7-.06.95l-.4.4c.35.9 1.05 1.6 1.95 1.95l.4-.4c.26-.24.66-.27.95-.06l1 .7c.35.25.37.75.06 1.05l-.5.5c-.5.5-1.25.6-1.9.3a7.2 7.2 0 0 1-3.65-3.65c-.3-.65-.2-1.4.3-1.9l.5-.5Z" />
      <path d="M13 5.9a3.4 3.4 0 0 1 3.1 3.1M13.1 4.2a5.1 5.1 0 0 1 4.7 4.7" />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 21v-7.5h2.55l.38-3H13.5V8.6c0-.87.24-1.46 1.49-1.46h1.59V4.47A21 21 0 0 0 14.27 4.35c-2.3 0-3.87 1.4-3.87 3.97v2.18H7.8v3h2.6V21h3.1Z" />
    </svg>
  );
}
