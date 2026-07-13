import { EmptyState } from "@/components/feedback/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { MetricCard } from "@/components/shared/metric-card";

type ModuleOverviewProps = {
  title: string;
  description: string;
  breadcrumbs: { label: string; href?: string }[];
  metrics: {
    label: string;
    value: string;
    detail: string;
    tone?: "neutral" | "success" | "warning" | "danger";
  }[];
  emptyTitle: string;
  emptyDescription: string;
  children?: React.ReactNode;
};

export function ModuleOverview({
  children,
  title,
  description,
  breadcrumbs,
  metrics,
  emptyTitle,
  emptyDescription,
}: ModuleOverviewProps) {
  return (
    <>
      <PageHeader
        breadcrumbs={breadcrumbs}
        description={description}
        title={title}
      />
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard
            detail={metric.detail}
            key={metric.label}
            label={metric.label}
            tone={metric.tone}
            value={metric.value}
          />
        ))}
      </section>
      {children ?? (
        <section className="mt-6">
          <EmptyState
            description={emptyDescription}
            title={emptyTitle}
          />
        </section>
      )}
    </>
  );
}
