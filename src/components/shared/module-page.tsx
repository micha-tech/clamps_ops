import { ModuleOverview } from "@/components/shared/module-overview";
import { type ModulePageConfig } from "@/modules/module-pages/config";

export const dynamic = "force-dynamic";

export async function ModulePage({ config }: { config: ModulePageConfig }) {
  const metrics = await config.getMetrics();

  return (
    <ModuleOverview
      breadcrumbs={config.breadcrumbs}
      description={config.description}
      emptyDescription={config.emptyDescription}
      emptyTitle={config.emptyTitle}
      metrics={metrics}
      title={config.title}
    />
  );
}
