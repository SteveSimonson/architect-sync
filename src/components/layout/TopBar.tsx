"use client";

export default function TopBar() {
  return (
    <header className="flex justify-between items-center px-6 w-full h-16 sticky top-0 z-50 bg-surface border-b border-outline-variant/10">
      <div className="flex items-center gap-4">
        <h2 className="font-headline text-xl font-bold text-on-surface tracking-tight">
          Architect Sync
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex bg-surface-container rounded-full px-4 py-1 items-center gap-2">
          <span className="material-symbols-outlined text-on-secondary-container text-sm">search</span>
          <input
            className="bg-transparent border-none focus:ring-0 text-sm w-48 placeholder:text-on-secondary-container placeholder:opacity-50 text-on-surface"
            placeholder="Search configs..."
            type="text"
          />
        </div>

        <div className="flex items-center gap-2 px-3 py-1 bg-surface-container-low rounded-full">
          <span className="material-symbols-outlined text-tertiary text-sm">cloud_done</span>
          <span className="text-xs font-semibold text-tertiary">Dropbox Connected</span>
        </div>

        <button className="p-2 text-on-secondary-container hover:bg-surface-container-low rounded-full transition-colors">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <button className="p-2 text-on-secondary-container hover:bg-surface-container-low rounded-full transition-colors">
          <span className="material-symbols-outlined">settings</span>
        </button>

        <div className="w-8 h-8 rounded-full border-2 border-primary bg-secondary-container flex items-center justify-center text-primary font-bold text-xs overflow-hidden">
          <span>SA</span>
        </div>
      </div>
    </header>
  );
}
