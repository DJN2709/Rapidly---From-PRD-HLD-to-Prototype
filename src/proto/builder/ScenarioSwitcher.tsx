'use client';

import * as React from 'react';
import { Database, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface Scenario {
  id: string;
  file: string;
  label: string;
  description: string;
}

interface ScenarioManifest {
  default: string;
  scenarios: Scenario[];
}

interface ScenarioSwitcherProps {
  currentScenario: string;
  onScenarioChange: (scenarioId: string) => void;
}

export function ScenarioSwitcher({
  currentScenario,
  onScenarioChange,
}: ScenarioSwitcherProps) {
  const [manifest, setManifest] = React.useState<ScenarioManifest | null>(null);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    // Load scenario manifest
    fetch('/rag/scenarios/manifest.json')
      .then((res) => res.json())
      .then((data) => setManifest(data))
      .catch((err) => console.error('Failed to load scenario manifest:', err));
  }, []);

  const currentScenarioData = manifest?.scenarios.find(
    (s) => s.id === currentScenario
  );

  const handleSelect = (scenarioId: string) => {
    onScenarioChange(scenarioId);
    setOpen(false);
  };

  if (!manifest) {
    return (
      <Button size="sm" variant="ghost" disabled>
        <Database className="h-4 w-4 mr-1" />
        Loading...
      </Button>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="ghost" className="gap-2">
          <Database className="h-4 w-4" />
          <span className="hidden sm:inline">
            {currentScenarioData?.label || 'Baseline'}
          </span>
          <Badge variant="info" className="text-xs">
            Data
          </Badge>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Switch Data Scenario</DialogTitle>
        </DialogHeader>
        <div className="space-y-2 mt-4">
          {manifest.scenarios.map((scenario) => {
            const isActive = scenario.id === currentScenario;
            return (
              <button
                key={scenario.id}
                onClick={() => handleSelect(scenario.id)}
                className={cn(
                  'w-full rounded-md border p-3 text-left transition-colors',
                  isActive
                    ? 'border-primary-500 bg-primary-500/10'
                    : 'border-border-default hover:border-border-strong hover:bg-bg-hover'
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm">
                        {scenario.label}
                      </span>
                      {isActive && (
                        <Check className="h-4 w-4 text-primary-500" />
                      )}
                    </div>
                    <p className="text-xs text-fg-muted">
                      {scenario.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        <div className="mt-4 text-xs text-fg-muted border-t border-border-default pt-3">
          <p>
            <strong>Tip:</strong> Scenarios let you test your prototype with different datasets
            without changing code. Create new scenarios in <code className="text-xs bg-bg-sunken px-1 py-0.5 rounded">rag/scenarios/</code>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

