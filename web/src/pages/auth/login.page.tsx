import { LoginForm } from '@features/login';

import { AuthCard } from './ui/auth-card';

export function LoginPage() {
  return (
    <AuthCard
      title="Вход"
      description="Войдите с рабочей учётной записью"
      link={{ to: '/password-reset', label: 'Забыли пароль?' }}
    >
      <LoginForm />
    </AuthCard>
  );
}
