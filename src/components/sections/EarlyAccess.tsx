import { ArrowRight } from 'lucide-react';

export function EarlyAccess() {
    return (
        <section className="py-24 px-4 md:px-6 text-center">
            <div className="max-w-xl mx-auto space-y-6">
                <h2 className="text-3xl font-bold font-outfit">Get Early Access</h2>
                <p className="text-gray-500">Join the waitlist to get notified when we launch for your university.</p>

                <form className="flex w-full max-w-sm mx-auto items-center space-x-2">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="flex-1 h-10 px-4 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                        required
                    />
                    <button
                        type="submit"
                        className="h-10 px-4 bg-black text-white hover:bg-gray-800 rounded-md font-medium text-sm transition-colors flex items-center gap-2"
                    >
                        Notify Me <ArrowRight className="w-4 h-4" />
                    </button>
                </form>
                <p className="text-xs text-gray-400">No spam. Unsubscribe anytime.</p>
            </div>
        </section>
    );
}
