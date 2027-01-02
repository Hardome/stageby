import { Input } from '@shared/ui/input';
import { Label } from '@shared/ui/label';

export function LabelDemo() {
  return (
    <>
      <Label htmlFor="demo-city">Город</Label>
      <Input id="demo-city" />
    </>
  );
}
