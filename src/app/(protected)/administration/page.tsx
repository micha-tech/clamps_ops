import { ModulePage } from "@/components/shared/module-page";
import { modulePageConfigs } from "@/modules/module-pages/config";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams?: Promise<{
    created?: string | string[];
    error?: string | string[];
  }>;
};

export default async function Page({ searchParams }: PageProps) {
  return (
    <ModulePage
      config={modulePageConfigs.administration}
      searchParams={await searchParams}
    />
  );
}

