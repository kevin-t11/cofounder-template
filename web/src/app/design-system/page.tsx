import { ToastProvider } from "@/components/ui/toast";
import { Nav } from "@/components/showcase/nav";
import { Hero } from "@/components/showcase/hero";
import { Foundations } from "@/components/showcase/foundations";
import { Components } from "@/components/showcase/components";
import { Patterns } from "@/components/showcase/patterns";
import { Footer } from "@/components/showcase/footer";

export default function DesignSystemPage() {
  return (
    <ToastProvider>
      <Nav />
      <Hero />
      <main>
        <Foundations />
        <Components />
        <Patterns />
      </main>
      <Footer />
    </ToastProvider>
  );
}
