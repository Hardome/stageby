import { Card, CardDescription, CardHeader, CardTitle } from '@shared/ui/card';

export function CardDemo() {
  return (
    <>
      {(['default', 'sm'] as const).map((size) => (
        <Card key={size} size={size}>
          <CardHeader>
            <CardTitle>Дом на Лесной</CardTitle>
            <CardDescription>Екатеринбург · {size}</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </>
  );
}
