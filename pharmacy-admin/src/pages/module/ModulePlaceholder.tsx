import { PageHeader } from "@/components/data/PageHeader";
import { Card } from "@/components/ui/Card";

interface ModulePlaceholderProps {
  title: string;
  buildStep: number;
}

export function ModulePlaceholder({ title, buildStep }: ModulePlaceholderProps) {
  return (
    <>
      <PageHeader title={title} />
      <Card className="flex flex-col items-center justify-center gap-2 p-12 text-center">
        <p className="text-base font-medium">This module is not built yet</p>
        <p className="text-sm text-muted">
          {buildStep > 0
            ? `Scheduled for Phase 01, build step ${buildStep}.`
            : "The requested page does not exist."}
        </p>
      </Card>
    </>
  );
}
