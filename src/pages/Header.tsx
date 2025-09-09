import { NavLink } from "react-router-dom";

export default function Header() {
  const baseClass =
    "px-4 py-2 rounded hover:bg-gray-200 transition-colors";
  const activeClass = "bg-red-500 text-white";

  return (
    <nav className="flex gap-4 mb-6">
      <NavLink to="/" end className={({ isActive }) =>
        isActive ? `${baseClass} ${activeClass}` : baseClass
      }>
        Home
      </NavLink>

      <NavLink to="/product" className={({ isActive }) =>
        isActive ? `${baseClass} ${activeClass}` : baseClass
      }>
        Product
      </NavLink>

      <NavLink to="/detail" className={({ isActive }) =>
        isActive ? `${baseClass} ${activeClass}` : baseClass
      }>
        Detail
      </NavLink>
    </nav>
  );
}
