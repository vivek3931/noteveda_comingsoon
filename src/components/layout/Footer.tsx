import Image from 'next/image';
import Link from 'next/link';

export function Footer() {
    return (
        <footer className="py-12 border-t border-gray-100 bg-white">
            <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex flex-col items-center md:items-start md:text-left">
                    <Image
                        src="/noteveda.png"
                        alt="Noteveda Logo"
                        width={80}
                        height={60}
                        className="w-30 h-auto"
                    />
                    <p className="text-sm text-gray-500 mt-1">Academic resource platform</p>
                </div>

                <div className="flex gap-8 text-sm text-gray-500">
                    <Link href="/about" className="hover:text-black transition-colors">About</Link>
                    <Link href="/privacy" className="hover:text-black transition-colors">Privacy</Link>
                    <Link href="/terms" className="hover:text-black transition-colors">Terms</Link>
                </div>

                <div className="text-sm text-gray-400">
                    &copy; 2026 Noteveda.
                </div>
            </div>
        </footer>
    );
}
