
import { PressKit } from '@/data/press-kit';
import { Mail, Instagram, MessageCircle, Music } from 'lucide-react';

interface ContactProps {
    data: PressKit;
}

export function Contact({ data }: ContactProps) {
    const getIcon = (platform: string) => {
        switch (platform) {
            case 'Email': return <Mail size={32} />;
            case 'Instagram': return <Instagram size={32} />;
            case 'WhatsApp': return <MessageCircle size={32} />;
            case 'SoundCloud': return <Music size={32} />;
            default: return <Mail size={32} />;
        }
    };

    return (
        <section id="contact" className="py-24 bg-blue-900 text-white px-4">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-5xl font-black mb-6 uppercase">Book {data.artistName}</h2>
                <p className="text-xl text-blue-200 mb-12 font-light">Available for bookings worldwide.</p>

                <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
                    {data.socials.map((social, idx) => (
                        <a
                            key={idx}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-6 rounded-2xl transition-all hover:scale-105 min-w-[250px]"
                        >
                            {getIcon(social.platform)}
                            <span className="font-bold text-lg">{social.label || social.platform}</span>
                        </a>
                    ))}
                </div>

                <footer className="mt-24 pt-8 border-t border-white/10 text-neutral-400 text-sm">
                    &copy; {new Date().getFullYear()} {data.artistName}. All Rights Reserved.
                </footer>
            </div>
        </section>
    );
}
