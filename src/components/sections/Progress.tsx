import { CheckCircle2, Loader2 } from 'lucide-react';

export function Progress() {
    return (
        <section className="py-16 px-4 md:px-6 border-b border-gray-100">
            <div className="max-w-2xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="font-outfit font-bold text-xl">Platform Status</h3>
                    <span className="px-3 py-1 text-xs font-semibold bg-green-100 text-green-700 rounded-full">v0.9 Beta</span>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-lg">
                        <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-black" />
                            <span className="font-medium">Core platform ready</span>
                        </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-lg">
                        <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-black" />
                            <span className="font-medium">Secure downloads implemented</span>
                        </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-lg">
                        <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-black" />
                            <span className="font-medium">AI Tools (Q&A, Quiz) Ready</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
