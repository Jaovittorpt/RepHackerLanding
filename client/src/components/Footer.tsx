export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/30 py-8">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        <div className="text-center space-y-4">
          <div className="text-2xl font-bold">
            REP <span className="text-primary">HACKER</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {currentYear} REP HACKER. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
