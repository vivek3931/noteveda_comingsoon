import { CheckCircle2, FileText, Bot, ShieldCheck, Download } from 'lucide-react';

const features = [
    {
        icon: ShieldCheck,
        text: "Verified university notes"
    },
    {
        icon: FileText,
        text: "Previous year question papers"
    },
    {
        icon: Download,
        text: "Smart PDF preview & download"
    },
    {
        icon: Bot,
        text: "AI Chatbot: Q&A, Summarization & Quiz"
    },
    {
        icon: CheckCircle2,
        text: "Credit-based fair access"
    }
];

export function Features() {
    return (
        <section className="py-24 bg-gray-50 border-y border-gray-100">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold font-outfit mb-4">Everything You Need</h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">we have curated the best resources and tools to help you ace your exams.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100 hover:border-gray-200 transition-colors shadow-sm cursor-default">
                            <div className="p-2 bg-black/5 rounded-lg text-black">
                                <feature.icon className="w-6 h-6" />
                            </div>
                            <div className="pt-1">
                                <h3 className="font-semibold text-lg font-outfit mb-1">{feature.text}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
