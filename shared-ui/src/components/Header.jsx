import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
    isActive ? "text-blue-600 font-medium" : "text-gray-700 hover:text-blue-600";

export default function Header({ logo = "AirVault", links = [] }) {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 w-full bg-white shadow">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
                <Link to="/" className="text-2xl font-bold text-blue-600">
                    {logo}
                </Link>

                <ul className="hidden gap-6 md:flex">
                    {links.map((link) => (
                        <li key={link.label}>
                            <NavLink to={link.to} className={linkClass}>
                                {link.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                <button
                    type="button"
                    className="cursor-pointer text-2xl md:hidden"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                    aria-expanded={open}
                >
                    {open ? "✕" : "☰"}
                </button>
            </nav>

            {open && (
                <ul className="flex flex-col gap-3 border-t px-4 py-4 md:hidden">
                    {links.map((link) => (
                        <li key={link.label}>
                            <NavLink
                                to={link.to}
                                className={linkClass}
                                onClick={() => setOpen(false)}
                            >
                                {link.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            )}
        </header>
    );
}