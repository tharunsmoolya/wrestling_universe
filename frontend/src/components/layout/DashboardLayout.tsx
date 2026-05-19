import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

function DashboardLayout({ children }: Props) {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">
      {/* Sidebar */}
      <aside className="w-64 bg-zinc-900 border-r border-zinc-800 p-4">
        <h1 className="text-2xl font-bold text-red-500 mb-8">
          Wrestling Universe
        </h1>

        <nav className="space-y-4">
          <button className="block w-full text-left hover:text-red-400">
            Dashboard
          </button>

          <button className="block w-full text-left hover:text-red-400">
            Wrestlers
          </button>

          <button className="block w-full text-left hover:text-red-400">
            Brands
          </button>

          <button className="block w-full text-left hover:text-red-400">
            Shows
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}

export default DashboardLayout;
