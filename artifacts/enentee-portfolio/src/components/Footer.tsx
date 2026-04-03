export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="font-display font-bold tracking-widest text-lg text-white">
          ENENTEE
        </div>

        <div className="text-sm text-muted-foreground text-center md:text-right space-y-1">
          <p>&copy; {year} Hari's World. All rights reserved.</p>
          <p className="text-xs text-muted-foreground/60">Designed by Hari</p>
        </div>
      </div>
    </footer>
  );
}