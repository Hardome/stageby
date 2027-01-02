import { Toggle as TogglePrimitive } from '@base-ui/react/toggle';
import { tv, type VariantProps } from 'tailwind-variants';

const selectedStyles = [
  'aria-pressed:bg-control-selected aria-pressed:text-control-selected-foreground',
  'aria-pressed:hover:bg-control-selected aria-pressed:hover:text-control-selected-foreground',
];

const toggleVariants = tv({
  base: [
    'group/toggle inline-flex items-center justify-center gap-1 text-sm font-medium',
    'whitespace-nowrap transition-all outline-none hover:bg-control-hover hover:text-foreground',
    'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring',
    'disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive',
    'aria-invalid:ring-destructive/20',
    'dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0',
    "[&_svg:not([class*='size-'])]:size-4",
  ],
  variants: {
    variant: {
      default: ['bg-transparent', ...selectedStyles],
      outline: ['border border-input bg-transparent hover:bg-control-hover', ...selectedStyles],
      ghost: ['bg-transparent', ...selectedStyles],
    },
    square: {
      true: 'rounded-none',
      false: 'rounded-lg',
    },
    size: {
      default: 'h-10 min-w-10 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
      sm: [
        'h-8 min-w-8 px-2.5 text-[13px]',
        'has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5',
        "[&_svg:not([class*='size-'])]:size-3.5",
      ],
      lg: 'h-12 min-w-12 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
    },
  },
  compoundVariants: [{ size: 'sm', square: false, class: 'rounded-[min(var(--radius-md),12px)]' }],
  defaultVariants: {
    variant: 'default',
    size: 'default',
    square: false,
  },
});

function Toggle({
  className,
  variant = 'default',
  size = 'default',
  square = false,
  ...properties
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={
        typeof className === 'function'
          ? (state) => toggleVariants({ variant, size, square, className: className(state) })
          : toggleVariants({ variant, size, square, className })
      }
      {...properties}
    />
  );
}

export { Toggle, toggleVariants };
