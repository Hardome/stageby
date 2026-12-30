import { PasswordResetForm } from '@features/auth/password-reset';

import { AuthCard } from './ui/auth-card';

export function PasswordResetPage() {
  return (
    <AuthCard
      title="Восстановление доступа"
      description="Отправьте руководителю запрос на новый пароль"
      link={{ to: '/login', label: 'Вернуться ко входу' }}
    >
      <PasswordResetForm />
    </AuthCard>
  );
}
