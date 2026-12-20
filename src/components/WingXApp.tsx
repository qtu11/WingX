'use client';

import React, { useCallback, useState } from 'react';
import { Lang } from '@/data/wingxData';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { MarqueeStrip } from './MarqueeStrip';
import { VisionSection } from './VisionSection';
import { TechBentoSection } from './TechBentoSection';
import { DroneShowcaseSection } from './DroneShowcaseSection';
import { MissionsSection } from './MissionsSection';
import { RoadmapSection } from './RoadmapSection';
import { TeamSection } from './TeamSection';
import { Footer } from './Footer';
import { ContactModal, MissionHubModal } from './Modals';

export const WingXApp: React.FC = () => {
  const [lang, setLang] = useState<Lang>('vi');
  const [hubOpen, setHubOpen] = useState(false);
  const [hubTab, setHubTab] = useState<'radar' | 'booking'>('radar');
  const [hubTier, setHubTier] = useState<'pooled' | 'dedicated'>('pooled');
  const [contactOpen, setContactOpen] = useState(false);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'vi' ? 'en' : 'vi'));
  }, []);

  const openRadar = useCallback(() => {
    setHubTab('radar');
    setHubOpen(true);
  }, []);

  const openBooking = useCallback((tier: 'pooled' | 'dedicated' | 'partner') => {
    if (tier === 'partner') {
      setContactOpen(true);
      return;
    }
    setHubTier(tier);
    setHubTab('booking');
    setHubOpen(true);
  }, []);

  return (
    <>
      <Navbar lang={lang} onToggleLang={toggleLang} onOpenHub={openRadar} />
      <main>
        <HeroSection lang={lang} onOpenHub={openRadar} />
        <MarqueeStrip />
        <VisionSection lang={lang} onOpenHub={openRadar} />
        <TechBentoSection lang={lang} />
        <DroneShowcaseSection lang={lang} />
        <MissionsSection
          lang={lang}
          onOpenHubBooking={openBooking}
          onOpenContact={() => setContactOpen(true)}
        />
        <RoadmapSection lang={lang} />
        <TeamSection
          lang={lang}
          onOpenHub={openRadar}
          onOpenContact={() => setContactOpen(true)}
        />
      </main>
      <Footer
        lang={lang}
        onOpenHub={openRadar}
        onOpenContact={() => setContactOpen(true)}
      />

      <MissionHubModal
        open={hubOpen}
        initialTab={hubTab}
        initialTier={hubTier}
        lang={lang}
        onClose={() => setHubOpen(false)}
      />
      <ContactModal
        open={contactOpen}
        lang={lang}
        onClose={() => setContactOpen(false)}
      />
    </>
  );
};
