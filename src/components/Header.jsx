import { Link, NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 group"
        >
          <div className="h-9 w-9 rounded-2xl bg-white/10 flex items-center justify-center shadow-md group-hover:scale-105 transition">
            <span className="text-xl">🎟️</span>
          </div>
          <span className="text-lg sm:text-xl font-semibold tracking-wide text-white">
            Event<span className="font-bold">Hub</span>
          </span>
        </Link>

        <nav className="hidden sm:flex items-center gap-4 text-sm font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-full transition ${
                isActive
                  ? "bg-white text-indigo-700 shadow"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            Events
          </NavLink>
          <NavLink
            to="/admin/create-event"
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-full transition ${
                isActive
                  ? "bg-white text-indigo-700 shadow"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            Create Event
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
