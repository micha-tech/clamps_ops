import { ModulePage } from "@/components/shared/module-page";
import { modulePageConfigs } from "@/modules/module-pages/config";

export const dynamic = "force-dynamic";

export default function Page() {
  return <ModulePage config={modulePageConfigs.materialRequests} />;
}

