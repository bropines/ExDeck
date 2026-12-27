import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const alertVariants = cva(
  'relative flex w-full items-start gap-2.5 rounded-lg border px-3 py-2.5 text-xs leading-relaxed',
  {
    variants: {
      variant: {
        default: 'border-border bg-secondary/50 text-foreground',
        destructive:
          'border-destructive/40 bg-destructive/10 text-red-200',
        warning: 'border-warning/40 bg-warning/10 text-amber-100',
        success: 'border-success/40 bg-success/10 text-emerald-200',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {}

export function Alert({ className, variant, ...props }: AlertProps) {
  return (
    <div
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}
