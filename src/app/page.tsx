import { ToastProvider } from "@/components/ui/toast";
import { SiteHeader } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Logos } from "@/components/site/logos";
import { Orchestration } from "@/components/site/orchestration";
import { Features } from "@/components/site/features";
import { Guide } from "@/components/site/guide";
import { Tools } from "@/components/site/tools";
import { Industries } from "@/components/site/industries";
import { SiteFooter } from "@/components/site/footer";

export default function Home() {
  return (
    <ToastProvider>
      <SiteHeader />
      <main>
        <Hero />
        <Logos />
        <Orchestration />
        <Features />
        <Guide />
        <Tools />
        <Industries />
      </main>
      <SiteFooter />
    </ToastProvider>
  );
}
