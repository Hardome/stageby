import type { ReactNode } from 'react';

import { Link } from '@tanstack/react-router';
import { cn } from 'cn';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@shared/ui/card';

interface AuthCardProperties {
  title: string;
  description: string;
  link: { to: '/login' | '/password-reset'; label: string };
  children: ReactNode;
}

export function AuthCard({ title, description, link, children }: Readonly<AuthCardProperties>) {
  return (
    <main className="grid min-h-dvh place-items-center bg-background px-4 py-6 sm:py-8">
      <Card className="w-full max-w-md gap-0 [--card-spacing:--spacing(5)] sm:[--card-spacing:--spacing(6)]">
        <CardHeader className="gap-2 pb-(--card-spacing)">
          <div className="mb-3 flex items-center gap-2 text-base font-semibold">
            <img alt="" className="size-8 rounded-sm" height={32} src="/icons/stageby.svg" width={32} />
            <span>Stageby</span>
          </div>
          <CardTitle>
            <h1 className="text-[1.75rem]/8 font-semibold">{title}</h1>
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>{children}</CardContent>
        <CardFooter className="border-t-0 pt-2">
          <Link
            className={cn(
              'inline-flex min-h-11 items-center rounded-sm font-medium underline underline-offset-4',
              'hover:text-muted-foreground',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
            )}
            to={link.to}
          >
            {link.label}
          </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
