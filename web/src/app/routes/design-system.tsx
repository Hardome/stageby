import { createFileRoute, lazyRouteComponent } from '@tanstack/react-router';

import { NotFound } from '@shared/ui/not-found';

import { RequireSession } from '../layouts/require-session';

const Catalog = import.meta.env.DEV
  ? lazyRouteComponent(() => import('../devtools/design-system'), 'CatalogPage')
  : null;

export const Route = createFileRoute('/design-system')({
  component: DesignSystemRoute,
});

function DesignSystemRoute() {
  if (!Catalog) return <NotFound />;

  return (
    <RequireSession>
      <Catalog />
    </RequireSession>
  );
}
