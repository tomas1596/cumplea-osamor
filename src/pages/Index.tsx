import { useState } from "react";
import IntroOverlay from "@/components/IntroOverlay";
import AnimeSection from "@/components/AnimeSection";
import NarrativeSection from "@/components/NarrativeSection";
import TimeCounter from "@/components/TimeCounter";
import MiniGallery from "@/components/MiniGallery";
import ScrollMessages from "@/components/ScrollMessages";
import ChatSection from "@/components/ChatSection";
import FloatingHeart from "@/components/FloatingHeart";
import HiddenSurprise from "@/components/HiddenSurprise";
import TouchParticles from "@/components/TouchParticles";
import FinalMessage from "@/components/FinalMessage";
import ThemeToggle from "@/components/ThemeToggle";
import StarryBackground from "@/components/StarryBackground";

const Index = () => {
  const [introVisible, setIntroVisible] = useState(true);
  const [started, setStarted] = useState(false);

  const handleOpen = () => {
    if (navigator.vibrate) navigator.vibrate(50);
    setIntroVisible(false);
    setStarted(true);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      <StarryBackground />
      <IntroOverlay visible={introVisible} onOpen={handleOpen} />

      {started && (
        <main className="relative z-10">
          <AnimeSection />
          <NarrativeSection />
          <TimeCounter />
          <MiniGallery />
          <ScrollMessages />
          <ChatSection />
          <HiddenSurprise />
          <FinalMessage />
        </main>
      )}

      {started && (
        <>
          <TouchParticles />
          <FloatingHeart />
          <ThemeToggle />
        </>
      )}
    </div>
  );
};

export default Index;
