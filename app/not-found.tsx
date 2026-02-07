import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold text-foreground">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">
          {"P\u00E1gina n\u00E3o encontrada"}
        </p>
        <Link
          href="/"
          className="text-primary underline hover:text-primary/90"
        >
          {"Voltar ao In\u00EDcio"}
        </Link>
      </div>
    </div>
  );
}
