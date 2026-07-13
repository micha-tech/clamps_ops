import { ModuleOverview } from "@/components/shared/module-overview";
import { RecordEntryPanel } from "@/components/shared/record-entry-panel";
import { type ModulePageConfig } from "@/modules/module-pages/config";

export const dynamic = "force-dynamic";

type ModulePageProps = {
  config: ModulePageConfig;
  searchParams?: {
    created?: string | string[];
    error?: string | string[];
  };
};

function firstParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export async function ModulePage({ config, searchParams }: ModulePageProps) {
  const metrics = await config.getMetrics();
  const created = firstParam(searchParams?.created);
  const error = firstParam(searchParams?.error);

  return (
    <ModuleOverview
      breadcrumbs={config.breadcrumbs}
      description={config.description}
      emptyDescription={config.emptyDescription}
      emptyTitle={config.emptyTitle}
      metrics={metrics}
      title={config.title}
    >
      {config.recordEntry ? (
        <RecordEntryPanel
          created={created}
          error={error}
          module={config.recordEntry}
        />
      ) : null}
    </ModuleOverview>
  );
}
