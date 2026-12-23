import { Link } from "react-router-dom";

export default function Footer({
    brand = "AirVault",
    links = [],
    companyName,
    abn,
    address,
}) {
    const year = new Date().getFullYear();

    return (
        <footer className="w-full bg-gray-900 text-gray-300">
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pt-8 pb-24">
                <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
                    <span className="text-xl font-bold text-white">{brand}</span>

                    <ul className="flex flex-wrap justify-center gap-4">
                        {links.map((link) => (
                            <li key={link.label}>
                                <Link to={link.to} className="hover:text-white">
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex flex-col items-center gap-1 border-t border-gray-700 pt-4 text-center text-sm md:items-start md:text-left">
                    {companyName && <p>{companyName}</p>}
                    {abn && <p>ABN: {abn}</p>}
                    {address && <p>{address}</p>}
                    <p>
                        © {year} {brand}. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}