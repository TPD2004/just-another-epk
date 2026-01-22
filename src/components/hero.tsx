
import { PressKit } from '@/data/press-kit';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
    data: PressKit;
}

export function Hero({ data }: HeroProps) {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-neutral-900">
            {/* Background Image Placeholder */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/60 z-10" /> {/* Overlay */}
                <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${data.media.heroImage})` }}
                />
                {/* If no image, fallback gradient */}
                {!data.media.heroImage && (
                    <div className="w-full h-full bg-gradient-to-br from-indigo-900 to-black" />
                )}
            </div>

            {/* Content */}
            <div className="relative z-20 text-center px-4 animate-fade-in-up">
                <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-4 uppercase">
                    {data.artistName}
                </h1>
                <p className="text-xl md:text-2xl text-blue-200 font-light tracking-widest uppercase mb-12">
                    {data.tagline}
                </p>

                <a
                    href="#contact"
                    className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-400 transition-colors duration-300"
                >
                    BOOK NOW
                </a>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce text-white/50">
                <ArrowDown size={32} />
            </div>
        </section>
    );
}
