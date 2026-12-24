import type { ButtonHTMLAttributes } from 'react';

function buttonClass(className?: string) {
  return className ? `button ${className}` : 'button';
}

export function Button({ className, type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={buttonClass(className)} {...props} />;
}
