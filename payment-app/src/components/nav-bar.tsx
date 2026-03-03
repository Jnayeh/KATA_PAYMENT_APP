import {Link} from "react-router-dom";
import {useEffect, useRef} from "react";
import useThemeStore, {type ThemeType} from "../store/theme-store.ts";

export default function Navbar() {
    const navRef = useRef(null);
    const links = [
        { key: "1", ref: "/", label: "Home" },
        { key: "2", ref: "/orders", label: "Orders" },
        { key: "3", ref: "/payments", label: "Payments" }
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
            <div className="mt-auto">
                <h3 className="font-bold">Theme</h3>
                <div className="flex justify-center  gap-2">
                    <ThemeButton theme="light"  aria-label="light mode button">light</ThemeButton>
                    <ThemeButton theme="dark" className='p-2' aria-label="dark mode button">dark</ThemeButton>
                    <ThemeButton theme="system" className='p-2' aria-label="system theme button">system</ThemeButton>
                </div>
            </div>
        </nav>
    );
}

function ThemeButton({ children, theme, className, ...props }: Readonly<React.HTMLAttributes<HTMLButtonElement> & { theme:ThemeType}>) {
    const { theme: currentTheme, setTheme } = useThemeStore();
    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handler = () => setTheme('system');
        mediaQuery.addEventListener('change', handler);
        return () => mediaQuery.removeEventListener('change', handler);
    }, []);
    return (
        <button {...props} onClick={() => setTheme(theme)} className={`p-2 rounded-md border-primary grow border border-gray-100
        ${currentTheme == theme ? "bg-accent text-foreground font-bold" : "bg-foreground"}  ${className} `}>
            {children}
        </button>
    );
}