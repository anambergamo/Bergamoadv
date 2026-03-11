const Footer = () => {
  return (
    <footer className="bg-foreground border-t border-primary/10 py-8">
      <div className="container mx-auto px-4 text-center">
        <p className="text-primary-foreground/40 text-xs tracking-widest uppercase font-body">
          © {new Date().getFullYear()} Ana Maria C. Bergamo — Advocacia e Consultoria | OAB/SP 473.632
        </p>
      </div>
    </footer>
  );
};

export default Footer;
