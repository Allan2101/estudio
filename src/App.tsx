import { BookingWizard } from "./components/BookingWizard";
import { EntranceGate } from "./components/EntranceGate";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { HomeCare } from "./components/HomeCare";
import { ProtocolBuilder } from "./components/ProtocolBuilder";
import { RitualMenu } from "./components/RitualMenu";
import { Toast } from "./components/Toast";
import { Units } from "./components/Units";
import { WelcomeTray } from "./components/WelcomeTray";
import { useReveal } from "./lib/hooks";
import { BookingProvider } from "./state/booking";

function Shell() {
  useReveal();
  return (
    <>
      <EntranceGate onEnter={() => {}} />
      <Header />
      <main>
        <Hero />
        <RitualMenu />
        <ProtocolBuilder />
        <WelcomeTray />
        <HomeCare />
        <Units />
      </main>
      <Footer />
      <BookingWizard />
      <Toast />
    </>
  );
}

export default function App() {
  return (
    <BookingProvider>
      <Shell />
    </BookingProvider>
  );
}
