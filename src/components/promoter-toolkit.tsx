
import { PressKit } from '@/data/press-kit';
import { Download, FileText, Image as ImageIcon } from 'lucide-react';

interface PromoterToolkitProps {
    data: PressKit;
}

export function PromoterToolkit({ data }: PromoterToolkitProps) {
    return (
        <section className="py-20 bg-black text-white px-4 border-t border-neutral-900">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-2">Promoter Toolkit</h2>
                <p className="text-neutral-500 mb-10">Download high-res assets and technical requirements.</p>

                <div className="flex flex-wrap justify-center gap-6">
                    {data.downloads.map((item, idx) => (
                        <a
                            key={idx}
                            href={item.url}
                            download
                            className="flex items-center gap-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 px-6 py-4 rounded-lg transition-all group"
                        >
                            <div className="text-blue-500 group-hover:text-white transition-colors">
                                {item.label.includes('Photo') ? <ImageIcon size={24} /> : <FileText size={24} />}
                            </div>
                            <div className="text-left">
                                <div className="font-bold text-sm block">{item.label}</div>
                                <div className="text-xs text-neutral-500 uppercase tracking-wider">Download</div>
                            </div>
                            <Download size={16} className="ml-2 text-neutral-600 group-hover:text-white" />
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
