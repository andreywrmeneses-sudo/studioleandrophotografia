import { lazy, Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";

/**
 * O painel é carregado só no navegador (ssr: false + import sob demanda).
 * Ele usa bibliotecas que importam `react-dom` (arrastar fotos, Supabase). Se entrarem no
 * pacote do servidor, o empacotador de produção divide o servidor em arquivos que se
 * importam em ciclo ("__exportAll is not a function") e o site inteiro responde erro 500.
 */
const AdminPanel = lazy(() =>
  import("@/components/admin/AdminPanel").then((m) => ({ default: m.AdminPanel })),
);

export const Route = createFileRoute("/admin")({
  ssr: false,
  component: AdminPage,
  head: () => ({
    meta: [
      { title: "Painel | Studio Leandro Photografia" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

function AdminPage() {
  return (
    <div className="min-h-[100svh] bg-ink text-foreground">
      <Suspense
        fallback={
          <div className="grid min-h-[60vh] place-items-center">
            <Loader2 className="h-6 w-6 animate-spin text-signature" />
          </div>
        }
      >
        <AdminPanel />
      </Suspense>
    </div>
  );
}
