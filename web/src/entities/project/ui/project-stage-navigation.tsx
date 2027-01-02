import { CircleAlertIcon } from 'lucide-react';

import { Button } from '@shared/ui/button';

import type { ProjectStageNavigationProperties } from '../model/navigation';

export function ProjectStageNavigation({
  stages,
  currentStage,
  disabled,
  onStageChange,
}: Readonly<ProjectStageNavigationProperties>) {
  return (
    <ol className="flex min-w-0 flex-col gap-1" aria-label="Этапы проекта">
      {stages.map((stage, position) => (
        <li key={stage.index}>
          <Button
            type="button"
            variant={currentStage === stage.index ? 'selected' : 'ghost'}
            className="h-auto min-h-12 w-full justify-start gap-3 px-3 py-3 active:not-aria-[haspopup]:translate-y-0"
            aria-label={`Этап ${position + 1}. ${stage.title}${stage.hasError ? '. Есть ошибки' : ''}`}
            aria-current={currentStage === stage.index ? 'step' : undefined}
            disabled={disabled}
            onClick={() => onStageChange(stage.index)}
          >
            <span aria-hidden="true" className="w-5 shrink-0 text-center text-xs tabular-nums opacity-60">
              {position + 1}
            </span>
            <span className="min-w-0 flex-1 truncate text-left text-sm font-semibold">{stage.title}</span>
            {stage.hasError && (
              <CircleAlertIcon aria-hidden="true" data-icon="inline-end" className="text-destructive-text" />
            )}
          </Button>
        </li>
      ))}
    </ol>
  );
}
