import { createFileRoute, Outlet } from '@tanstack/react-router';

import { AppHeader } from '@widgets/app-header';

import { RequireSession } from '../layouts/require-session';

export const Route = createFileRoute('/_auth')({
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  return (
    <RequireSession>
      <div className="flex min-h-dvh flex-col">
        <AppHeader />
        <div className="flex min-w-0 flex-1 flex-col">
          <Outlet />
        </div>
      </div>
    </RequireSession>
  );
}
