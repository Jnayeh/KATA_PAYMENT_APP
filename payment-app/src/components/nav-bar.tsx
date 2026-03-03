import {Link} from "react-router-dom";
import {useRef} from "react";

export default function Navbar() {
    const navRef = useRef(null);
    const links = [
        {key: "1", ref: "/", label: "Home"},
        {key: "2", ref: "/orders", label: "Orders"},
        {key: "3", ref: "/payments", label: "Payments"}
    ]
    return (
        <nav ref={navRef} className="flex flex-col p-4 w-1/3 min-w-64 bg-foreground min-h-screen">
            <h2 className="p-2 text-lg lg:text-2xl font-bold">Customer Information</h2>
            <ul>
                {links.map(link => {
                    return (
                        <li key={link.key} className="bg-gray-100 dark:bg-zinc-700 font-bold rounded-md m-2">
                            <Link to={link.ref} className="w-full h-full p-2 text-center block">{link.label}</Link>
                        </li>
                    )
                })}
            </ul>
        </nav>
    );
}