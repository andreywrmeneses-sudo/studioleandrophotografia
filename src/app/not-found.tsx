import Link from "next/link";

import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <main className="nf">
      <Logo className="nf__logo" />
      <p className="eyebrow">Erro 404</p>
      <h1 className="section-title">
        Esta página <span className="sunlit">saiu do quadro.</span>
      </h1>
      <p className="lead">O endereço que você abriu não existe ou mudou de lugar.</p>
      <Link href="/" className="btn btn--ink">
        Voltar ao início
      </Link>
    </main>
  );
}
