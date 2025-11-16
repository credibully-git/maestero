import { NavLink } from "react-router-dom";

const topLinks = [
  { to: "/", label: "Dashboard" },
  { to: "/discover", label: "Discover" },
  { to: "/generate", label: "Generate" },
  { to: "/review", label: "Review" },
  { to: "/publish", label: "Publish" },
  { to: "/analytics", label: "Analytics" },
  { to: "/library", label: "Library" },
];

const bottomLinks = [
  { to: "/profile", label: "Profile" },
  { to: "/settings", label: "Settings" },
  { to: "/support", label: "Support" },
];

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-zinc-800 bg-zinc-950/95 px-4 py-6">
      <div className="mb-8 px-2 text-lg font-semibold tracking-wide text-violet-200">MAESTERO</div>
      <nav className="flex-1 space-y-6 text-sm">
        <div className="space-y-1">
          {topLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `block rounded-md px-3 py-2 transition hover:bg-zinc-800/60 hover:text-violet-100 ${
                  isActive ? "bg-violet-600/20 text-violet-200" : "text-zinc-400"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
        <div className="space-y-1 border-t border-zinc-800 pt-4">
          {bottomLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `block rounded-md px-3 py-2 transition hover:bg-zinc-800/60 hover:text-violet-100 ${
                  isActive ? "bg-violet-600/20 text-violet-200" : "text-zinc-400"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </aside>
  );
}
