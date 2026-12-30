import { FormProvider } from 'react-hook-form';

import { Button } from '@shared/ui/button';
import { FieldDescription, FieldGroup } from '@shared/ui/field';

import { useCreateUserForm } from '../../lib/use-create-user-form';
import type { UsersSearch } from '../../model/types';
import { ControlledTextField } from './controlled-text-field';
import { FormActions } from './form-actions';
import { PasswordFields } from './password-fields';
import { ProfileFields } from './profile-fields';

interface CreateUserFormProperties {
  managerId: number;
  search: UsersSearch;
}

export function CreateUserForm({ managerId, search }: Readonly<CreateUserFormProperties>) {
  const { form, mutation, errors, isLoading, loginValidationMessage, clearDraft, submit } = useCreateUserForm(
    managerId,
    search,
  );
  const isDisabled = mutation.isPending || isLoading;

  return (
    <FormProvider {...form}>
      <form className="flex flex-col gap-6" noValidate onSubmit={(event) => void submit(event)}>
        <FieldGroup className="gap-3">
          <ProfileFields disabled={isDisabled} />
          <ControlledTextField
            name="login"
            id="user-login"
            label="Логин (нельзя изменить после создания пользователя)"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={64}
            disabled={isDisabled}
            error={errors.login?.type === 'server' ? errors.login.message : loginValidationMessage}
          />
          <PasswordFields disabled={isDisabled} />
        </FieldGroup>
        <div className="flex flex-col gap-3 border-t pt-4">
          <FieldDescription>
            Черновик хранится в этой вкладке до создания пользователя или выхода из аккаунта. Пароль не сохраняется.
          </FieldDescription>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <FormActions
              pending={mutation.isPending}
              disabled={isLoading}
              search={search}
              label="Создать пользователя"
            />
            <Button
              type="button"
              variant="ghost"
              className="min-h-11 self-start text-sm font-medium"
              disabled={isDisabled}
              onClick={clearDraft}
            >
              Очистить черновик
            </Button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
