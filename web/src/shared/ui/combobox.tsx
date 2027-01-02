import * as React from 'react';

import { Combobox as ComboboxPrimitive } from '@base-ui/react';
import { cn } from 'cn';
import { CheckIcon, ChevronDownIcon, XIcon } from 'lucide-react';

import { Button } from '@shared/ui/button';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@shared/ui/input-group';

const Combobox = ComboboxPrimitive.Root;

function ComboboxValue({ ...properties }: Readonly<ComboboxPrimitive.Value.Props>) {
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...properties} />;
}

function ComboboxTrigger({ className, children, ...properties }: Readonly<ComboboxPrimitive.Trigger.Props>) {
  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      aria-label="Показать варианты"
      className={cn("[&_svg:not([class*='size-'])]:size-4", className)}
      {...properties}
    >
      {children}
      <ChevronDownIcon className="pointer-events-none size-4 text-muted-foreground" />
    </ComboboxPrimitive.Trigger>
  );
}

function ComboboxClear({ className, ...properties }: Readonly<ComboboxPrimitive.Clear.Props>) {
  return (
    <ComboboxPrimitive.Clear
      data-slot="combobox-clear"
      aria-label="Очистить выбор"
      render={<InputGroupButton variant="ghost" size="icon-xs" />}
      className={cn(className)}
      {...properties}
    >
      <XIcon className="pointer-events-none" />
    </ComboboxPrimitive.Clear>
  );
}

interface ComboboxInputProperties extends ComboboxPrimitive.Input.Props {
  showTrigger?: boolean;
  showClear?: boolean;
}

function ComboboxInput({
  className,
  children,
  disabled = false,
  showTrigger = true,
  showClear = false,
  ...properties
}: Readonly<ComboboxInputProperties>) {
  return (
    <ComboboxPrimitive.InputGroup render={<InputGroup className={cn('w-auto', className)} />}>
      <ComboboxPrimitive.Input render={<InputGroupInput disabled={disabled} />} {...properties} />
      <InputGroupAddon align="inline-end">
        {showTrigger && (
          <InputGroupButton
            size="icon-xs"
            variant="ghost"
            render={<ComboboxTrigger />}
            data-slot="input-group-button"
            className="group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent"
            disabled={disabled}
          />
        )}
        {showClear && <ComboboxClear disabled={disabled} />}
      </InputGroupAddon>
      {children}
    </ComboboxPrimitive.InputGroup>
  );
}

interface ComboboxContentProperties
  extends ComboboxPrimitive.Popup.Props,
    Pick<ComboboxPrimitive.Positioner.Props, 'side' | 'align' | 'sideOffset' | 'alignOffset' | 'anchor'> {}

function ComboboxContent({
  className,
  side = 'bottom',
  sideOffset = 6,
  align = 'start',
  alignOffset = 0,
  anchor,
  ...properties
}: Readonly<ComboboxContentProperties>) {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="isolate z-50"
      >
        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          data-chips={!!anchor}
          className={cn(
            [
              'group/combobox-content data-[side=bottom]:slide-in-from-top-2',
              'data-[side=inline-end]:slide-in-from-left-2',
              'data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2',
              'data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
              'data-open:fade-in-0 data-open:zoom-in-95 data-closed:fade-out-0 data-closed:zoom-out-95',
              'relative max-h-(--available-height) w-(--anchor-width)',
              'max-w-(--available-width) min-w-(--anchor-width)',
              'origin-(--transform-origin) overflow-hidden rounded-lg bg-popover',
              'text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100',
              'data-[chips=true]:min-w-(--anchor-width) data-open:animate-in data-closed:animate-out',
              '*:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0',
              '*:data-[slot=input-group]:h-8 *:data-[slot=input-group]:border-input/30',
              '*:data-[slot=input-group]:bg-input/30 *:data-[slot=input-group]:shadow-none',
            ],
            className,
          )}
          {...properties}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}

function ComboboxList({ className, ...properties }: Readonly<ComboboxPrimitive.List.Props>) {
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={cn(
        [
          'no-scrollbar',
          'max-h-[min(calc(--spacing(72)---spacing(9)),calc(var(--available-height)---spacing(9)))]',
          'scroll-py-1 overflow-y-auto overscroll-contain p-1 data-empty:p-0',
        ],
        className,
      )}
      {...properties}
    />
  );
}

function ComboboxItem({ className, children, ...properties }: Readonly<ComboboxPrimitive.Item.Props>) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(
        [
          'relative flex w-full cursor-pointer items-center gap-2 rounded-md py-1 pr-8 select-none',
          'pl-1.5 text-sm outline-hidden data-disabled:pointer-events-none',
          'data-highlighted:bg-accent data-highlighted:text-accent-foreground',
          'data-disabled:opacity-50',
          'not-data-[variant=destructive]:data-highlighted:**:text-accent-foreground',
          "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        ],
        className,
      )}
      {...properties}
    >
      {children}
      <ComboboxPrimitive.ItemIndicator
        render={<span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center" />}
      >
        <CheckIcon className="pointer-events-none" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
}

function ComboboxGroup({ className, ...properties }: Readonly<ComboboxPrimitive.Group.Props>) {
  return <ComboboxPrimitive.Group data-slot="combobox-group" className={cn(className)} {...properties} />;
}

function ComboboxLabel({ className, ...properties }: Readonly<ComboboxPrimitive.GroupLabel.Props>) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={cn('px-2 py-1.5 text-xs text-muted-foreground', className)}
      {...properties}
    />
  );
}

function ComboboxCollection({ ...properties }: Readonly<ComboboxPrimitive.Collection.Props>) {
  return <ComboboxPrimitive.Collection data-slot="combobox-collection" {...properties} />;
}

function ComboboxEmpty({ className, ...properties }: Readonly<ComboboxPrimitive.Empty.Props>) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn(
        [
          'hidden w-full justify-center py-2 text-center text-sm text-muted-foreground',
          'group-data-empty/combobox-content:flex',
        ],
        className,
      )}
      {...properties}
    />
  );
}

function ComboboxSeparator({ className, ...properties }: Readonly<ComboboxPrimitive.Separator.Props>) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={cn('-mx-1 my-1 h-px bg-border', className)}
      {...properties}
    />
  );
}

function ComboboxChips({
  className,
  ...properties
}: React.ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> & ComboboxPrimitive.Chips.Props) {
  return (
    <ComboboxPrimitive.Chips
      data-slot="combobox-chips"
      className={cn(
        [
          'flex min-h-8 flex-wrap items-center gap-1 rounded-(--radius-control) border',
          'border-control-border bg-control-background',
          'bg-clip-padding px-2.5 py-1 text-sm transition-colors focus-within:border-ring',
          'focus-within:ring-3 focus-within:ring-ring has-aria-invalid:border-destructive',
          'has-aria-invalid:ring-3 has-data-[slot=combobox-chip]:px-1',
          'has-aria-invalid:ring-destructive/20',
          'dark:has-aria-invalid:border-destructive/50 dark:has-aria-invalid:ring-destructive/40',
        ],
        className,
      )}
      {...properties}
    />
  );
}

function ComboboxChip({
  className,
  children,
  showRemove = true,
  ...properties
}: ComboboxPrimitive.Chip.Props & {
  showRemove?: boolean;
}) {
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn(
        [
          'flex h-[calc(--spacing(5.25))] w-fit items-center justify-center gap-1',
          'rounded-sm bg-muted px-1.5 text-xs font-medium whitespace-nowrap text-foreground',
          'has-disabled:pointer-events-none has-disabled:cursor-not-allowed',
          'has-disabled:opacity-50 has-data-[slot=combobox-chip-remove]:pr-0',
        ],
        className,
      )}
      {...properties}
    >
      {children}
      {showRemove && (
        <ComboboxPrimitive.ChipRemove
          render={<Button variant="ghost" size="icon-xs" />}
          className="-ml-1 opacity-50 hover:opacity-100"
          data-slot="combobox-chip-remove"
        >
          <XIcon className="pointer-events-none" />
        </ComboboxPrimitive.ChipRemove>
      )}
    </ComboboxPrimitive.Chip>
  );
}

function ComboboxChipsInput({ className, ...properties }: Readonly<ComboboxPrimitive.Input.Props>) {
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-chip-input"
      className={cn('min-w-16 flex-1 outline-none', className)}
      {...properties}
    />
  );
}

function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null);
}

export {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
};
