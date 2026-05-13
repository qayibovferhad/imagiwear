import type { ReactNode } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { cn } from '../../utils/cn';

export interface ControlPanelCardProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  highlighted?: boolean;
  className?: string;
}

export function ControlPanelCard({
  title,
  description,
  actions,
  children,
  highlighted = false,
  className,
}: ControlPanelCardProps) {
  return (
    <Card
      className={cn(
        'transition-all duration-200',
        highlighted && 'border-cyber-cyan/40 shadow-glow-sm',
        className,
      )}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <CardTitle className="truncate text-sm">{title}</CardTitle>
            {description && (
              <CardDescription className="mt-0.5 text-xs">
                {description}
              </CardDescription>
            )}
          </div>
          {actions && <div className="shrink-0">{actions}</div>}
        </div>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
