import { Fragment, type ReactNode } from 'react';

import { Navigate, useLocation } from '@tanstack/react-router';

import { useAuth } from '@shared/context';
import { safeReturnTo } from '@shared/lib';

import { AuthStatus } from '../providers/auth-status';

export function RequireSession({ children }: Readonly<{ children: ReactNode }>) {
  const { user, isPending, error } = useAuth();
  const href = useLocation({ select: (location) => location.href });

  if (isPending || error) return <AuthStatus />;
  if (!user) {
    const returnTo = safeReturnTo(href);

    return returnTo ? <Navigate to="/login" search={{ returnTo }} replace /> : <AuthStatus />;
  }

  return <Fragment key={user.id}>{children}</Fragment>;
}
