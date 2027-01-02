import { Alert, AlertTitle } from '@shared/ui/alert';

export function AlertDemo() {
  return (
    <>
      {(['default', 'success', 'warning', 'destructive'] as const).map((variant) => (
        <Alert key={variant} variant={variant}>
          <AlertTitle>{variant}</AlertTitle>
        </Alert>
      ))}
    </>
  );
}
