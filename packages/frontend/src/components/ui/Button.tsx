import { Loader2 } from 'lucide-react';
import type { ReactNode } from 'react';

type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'destructive';
  loading?: boolean;
  disabled?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

function Button({
  children,
  variant = 'primary',
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  onClick,
  type = 'button',
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';

  const variants: Record<typeof variant, string> = {
    primary: 'bg-[#3B1B4C] text-[18px] text-white hover:bg-[#8A38F5]',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
    destructive: 'bg-red-600 text-white hover:bg-red-700',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading || disabled}
      className={`${baseStyles} ${variants[variant]}`}
      {...props}
    >
      {/* Icône ou spinner à gauche */}
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {!loading && icon && iconPosition === 'left' && <span className="h-4 w-4">{icon}</span>}

      {/* Texte */}
      <span>{children}</span>

      {/* Icône à droite */}
      {!loading && icon && iconPosition === 'right' && <span className="h-4 w-4">{icon}</span>}
    </button>
  );
}

export { Button, type ButtonProps };
