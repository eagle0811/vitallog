interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'danger' | 'muted';
}

const variantClasses = {
  primary: 'bg-primary-light text-primary',
  secondary: 'bg-secondary-light text-secondary',
  accent: 'bg-accent-light text-accent',
  danger: 'bg-danger-light text-danger',
  muted: 'bg-border text-muted',
};

export default function Badge({ children, variant = 'primary' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${variantClasses[variant]}`}
    >
      {children}
    </span>
  );
}
