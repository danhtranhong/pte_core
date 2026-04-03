export default function Footer() {
    return (
      <footer className="border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-serif text-xl text-foreground">Anna Nguyen</p>
          <p className="font-sans text-xs text-muted-foreground tracking-wide">
            © {new Date().getFullYear()} Anna Nguyen PTE Core Masterclass. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="https://facebook.com/annanguyen.pte" target="_blank" rel="noopener noreferrer" className="font-sans text-xs text-muted-foreground hover:text-foreground transition-colors min-h-[48px] min-w-[48px] flex items-center justify-center">Facebook</a>
            <a href="mailto:anna.nguyen.pte@gmail.com" className="font-sans text-xs text-muted-foreground hover:text-foreground transition-colors min-h-[48px] min-w-[48px] flex items-center justify-center">Email</a>
          </div>
        </div>
      </footer>
    );
  }