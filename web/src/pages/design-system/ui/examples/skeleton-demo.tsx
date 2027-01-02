import { Skeleton } from '@shared/ui/skeleton';

export function SkeletonDemo() {
  return (
    <div className="grid w-full gap-2">
      <Skeleton className="h-6 w-1/3" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  );
}
