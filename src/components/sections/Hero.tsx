

export function Hero() {
    return (
        <section className="pt-32 pb-16 md:pt-48 md:pb-32 px-4 md:px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
            <div className="space-y-6 max-w-4xl">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-black font-outfit leading-[1.1]">
                    Notes. Papers. Smarter Studying — <span className="text-gray-500">All in One Place.</span>
                </h1>

                <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto font-inter leading-relaxed">
                    Access verified notes, previous year papers, and AI-assisted study tools — available now for university students.
                </p>

                <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
                    {/* Visual Anchor Placeholder - Clean Document Representation */}
                    <div className="relative group cursor-default">
                        <div className="absolute -inset-1 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative px-8 py-6 bg-white ring-1 ring-gray-900/5 rounded-lg leading-none flex items-top justify-start space-x-6">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                                <p className="text-slate-800 font-medium">University_Physics_Module_1.pdf</p>
                                <p className="text-slate-500 text-sm">Verified • 12.4 MB • 240 Downloads</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
