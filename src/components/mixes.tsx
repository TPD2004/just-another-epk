
import { PressKit } from '@/data/press-kit';

interface MixesProps {
    data: PressKit;
}

export function Mixes({ data }: MixesProps) {
    return (
        <section id="mixes" className="py-24 bg-neutral-900 text-white px-4 md:px-8">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold mb-12 text-center text-blue-400">Featured Sets</h2>

                <div className="flex flex-wrap justify-center gap-8">
                    {data.mixes.map((mix, idx) => (
                        <div key={idx} className="bg-black rounded-xl overflow-hidden shadow-2xl hover:shadow-blue-900/20 transition-all duration-300 border border-neutral-800 w-full max-w-2xl">
                            <div className="aspect-[16/9] w-full bg-neutral-800 relative">
                                {mix.embedUrl ? (
                                    <iframe
                                        width="100%"
                                        height="100%"
                                        scrolling="no"
                                        frameBorder="no"
                                        allow="autoplay"
                                        src={mix.embedUrl}
                                        title={mix.title}
                                    ></iframe>
                                ) : (
                                    <div className="flex items-center justify-center h-full text-neutral-500">
                                        <span className="font-mono text-sm">Embed not available</span>
                                    </div>
                                )}
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2">{mix.title}</h3>
                                <p className="text-neutral-400 text-sm mb-4">{mix.description}</p>
                                <a
                                    href={mix.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-400 hover:text-white text-sm font-semibold uppercase tracking-wider"
                                >
                                    Listen on {mix.platform} &rarr;
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
