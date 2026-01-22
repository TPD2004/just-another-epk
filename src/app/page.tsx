
import { PRESS_KIT } from "@/data/press-kit";
import { Hero } from "@/components/hero";
import { Bio } from "@/components/bio";
import { Mixes } from "@/components/mixes";
import { PromoterToolkit } from "@/components/promoter-toolkit";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <main className="bg-black min-h-screen text-white">
      <Hero data={PRESS_KIT} />
      <Bio data={PRESS_KIT} />
      <Mixes data={PRESS_KIT} />
      <PromoterToolkit data={PRESS_KIT} />
      <Contact data={PRESS_KIT} />
    </main>
  );
}
