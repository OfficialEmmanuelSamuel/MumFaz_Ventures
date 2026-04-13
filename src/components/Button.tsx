import { Link } from 'react-router-dom';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Shared = {
  children: ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
  full?: boolean;
};

type AnchorProps = Shared & {
  href: string;
  target?: string;
  rel?: string;
  to?: never;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'>;

type LinkProps = Shared & {
  to: string;
  href?: never;
};

type NativeProps = Shared & {
  href?: never;
  to?: never;
} & ButtonHTMLAttributes<HTMLButtonElement>;

type Props = AnchorProps | LinkProps | NativeProps;

const base =
  'inline-flex items-center justify-center rounded-full font-bold transition focus:outline-none focus:ring-2 focus:ring-emerald-400/70';

const variants = {
  primary: 'bg-brand-500 text-white hover:bg-brand-700',
  secondary: 'border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100',
  ghost: 'bg-transparent text-slate-700 hover:bg-slate-100',
};

const sizes = {
  sm: 'px-3 py-2 text-xs',
  md: 'px-5 py-3 text-sm',
};

function cls(...parts: Array<string | undefined | false>) {
  return parts.filter(Boolean).join(' ');
}

export function Button(props: Props) {
  const {
    children,
    className,
    variant = 'primary',
    size = 'md',
    full,
    ...rest
  } = props as Props;

  const classes = cls(base, variants[variant], sizes[size], full && 'w-full', className);

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    return (
      <a href={props.href} target={props.target} rel={props.rel} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as NativeProps)}>
      {children}
    </button>
  );
}
