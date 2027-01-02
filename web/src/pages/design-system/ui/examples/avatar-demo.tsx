import { Avatar, AvatarFallback } from '@shared/ui/avatar';

export function AvatarDemo() {
  return (
    <>
      {(['sm', 'default', 'lg'] as const).map((size) => (
        <Avatar key={size} size={size}>
          <AvatarFallback variant={size === 'lg' ? 'inverse' : 'default'}>АМ</AvatarFallback>
        </Avatar>
      ))}
    </>
  );
}
