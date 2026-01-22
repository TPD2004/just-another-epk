
import { PressKit } from '@/data/press-kit';

interface BioProps {
    data: PressKit;
}

export function Bio({ data }: BioProps) {
    return (
        <section id="bio" className="py-24 bg-black text-white px-4 md:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Image Side */}
                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Placeholder for Profile Image */}
                        <div
                            className="w-full h-full bg-neutral-800 bg-cover bg-center"
                            style={{ backgroundImage: `url(${data.media.profileImage})` }}
                        />
                    </div>

                    {/* Text Side */}
                    <div>
                        <h2 className="text-4xl font-bold mb-6 text-blue-500">The Profile</h2>
                        <div className="space-y-6 text-lg text-neutral-300 leading-relaxed">
                            <p>{data.bio.full}</p>
                        </div>

                        <div className="mt-10 grid grid-cols-2 gap-4">
                            {data.stats.map((stat, idx) => (
                                <div key={idx} className="bg-neutral-900 p-4 border-l-2 border-blue-500">
                                    <h3 className="text-sm text-neutral-500 uppercase tracking-widest">{stat.label}</h3>
                                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8">
                            <ul className="space-y-2">
                                {data.bio.highlights.map((highlight, idx) => (
                                    <li key={idx} className="flex items-center gap-2 text-white">
                                        <span className="w-2 h-2 bg-blue-500 rounded-full" />
                                        {highlight}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
