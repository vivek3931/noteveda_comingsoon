import Link from 'next/link';
import Image from 'next/image';
export function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    {/* Fallback to text logo since image gen failed, but styled to look like the requested logo */}
                    <Image
                        src="/noteveda.png"
                        alt="Noteveda Logo"
                        width={80}
                        height={60}
                        className="w-30 h-auto"
                    />
                </Link>
                {/* Optional: Add minimal nav if needed, but for coming soon, maybe just contact or nothing */}
            </div>
        </header>
    );
}
