import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

export function ArrowUpRight(props: IconProps) {
  return <svg {...base} {...props}><path d="M7 17 17 7M7 7h10v10" /></svg>;
}

export function ArrowRight(props: IconProps) {
  return <svg {...base} {...props}><path d="M4 12h15m-6-6 6 6-6 6" /></svg>;
}

export function ChevronLeft(props: IconProps) {
  return <svg {...base} {...props}><path d="m15 18-6-6 6-6" /></svg>;
}

export function ChevronRight(props: IconProps) {
  return <svg {...base} {...props}><path d="m9 18 6-6-6-6" /></svg>;
}

export function Menu(props: IconProps) {
  return <svg {...base} {...props}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
}

export function Close(props: IconProps) {
  return <svg {...base} {...props}><path d="m6 6 12 12M18 6 6 18" /></svg>;
}

export function Play(props: IconProps) {
  return <svg {...base} {...props}><path d="m9 6 9 6-9 6Z" /></svg>;
}

export function MapPin(props: IconProps) {
  return <svg {...base} {...props}><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
}

export function Clock(props: IconProps) {
  return <svg {...base} {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
}

export function Leaf(props: IconProps) {
  return <svg {...base} {...props}><path d="M20 4C11 4 5 8 5 14c0 3 2 5 5 5 7 0 10-7 10-15Z" /><path d="M4 20c3-5 7-8 12-11" /></svg>;
}

export function MessageCircle(props: IconProps) {
  return <svg {...base} {...props}><path d="M20 11.5a8 8 0 0 1-8 8 8.8 8.8 0 0 1-3.8-.9L4 20l1.4-4.1A8 8 0 1 1 20 11.5Z" /><path d="M8.5 11.5h.01m3.49 0h.01m3.49 0h.01" /></svg>;
}
