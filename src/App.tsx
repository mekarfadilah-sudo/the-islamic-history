/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomeView } from "./components/HomeView";
import { ProphetsView } from "./components/ProphetsView";
import { SirahView } from "./components/SirahView";
import { TimelineView } from "./components/TimelineView";
import { MapView } from "./components/MapView";
import { ExploreAIView } from "./components/ExploreAIView";
import { AuditView } from "./components/AuditView";
import type { NavSection } from "./data/types";

const SAVED_STORAGE_KEY = "ihs_saved_items_v1";
const READ_SIRAH_STORAGE_KEY = "ihs_read_sirah_v1";

function loadStringArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [section, setSection] = useState<NavSection>("home");
  const [selectedProphetId, setSelectedProphetId] = useState<string | null>(null);
  const [selectedSirahId, setSelectedSirahId] = useState<string | null>(null);
  const [selectedLocationId, setSelectedLocationId] = useState<string>("makkah");
  const [selectedTimelineEventId, setSelectedTimelineEventId] = useState<string | null>(null);
  const [askContext, setAskContext] = useState<string | null>(null);
  const [aiTab, setAiTab] = useState<"ask" | "explore">("ask");

  const [savedIds, setSavedIds] = useState<string[]>(() =>
    loadStringArray(SAVED_STORAGE_KEY)
  );
  const [readSirahIds, setReadSirahIds] = useState<string[]>(() =>
    loadStringArray(READ_SIRAH_STORAGE_KEY)
  );

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(READ_SIRAH_STORAGE_KEY, JSON.stringify(readSirahIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [readSirahIds]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigate = (next: NavSection) => {
    setSection(next);
    if (next === "prophets") setSelectedProphetId(null);
    if (next === "sirah") setSelectedSirahId(null);
    if (next === "explore") {
      setAiTab("ask");
      setAskContext(null);
    }
    scrollToTop();
  };

  const handleOpenAI = (tab: "ask" | "explore") => {
    setAskContext(null);
    setAiTab(tab);
    setSection("explore");
    scrollToTop();
  };

  const handleOpenProphet = (id: string) => {
    setSelectedProphetId(id);
    setSection("prophets");
    scrollToTop();
  };

  const handleOpenSirah = (id: string) => {
    setSelectedSirahId(id);
    setSection("sirah");
    setReadSirahIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    scrollToTop();
  };

  const handleJumpToMap = (locationId: string) => {
    setSelectedLocationId(locationId);
    setSection("map");
    scrollToTop();
  };

  const handleOpenTimelineEvent = (eventId: string) => {
    setSelectedTimelineEventId(eventId);
    setSection("timeline");
    scrollToTop();
  };

  const handleAskAbout = (contextTitle: string) => {
    setAskContext(contextTitle);
    setAiTab("ask");
    setSection("explore");
    scrollToTop();
  };

  const handleToggleSave = (key: string) => {
    setSavedIds((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const handleToggleReadSirah = (chapterId: string) => {
    setReadSirahIds((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E6] text-[#101C2B]">
      <Header activeSection={section} onNavigate={handleNavigate} />

      <main className="flex-1">
        {section === "home" && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenProphet={handleOpenProphet}
            onOpenSirah={handleOpenSirah}
            onJumpToMap={handleJumpToMap}
            onOpenAI={handleOpenAI}
            savedCount={savedIds.length}
            readSirahCount={readSirahIds.length}
          />
        )}

        {section === "prophets" && (
          <ProphetsView
            selectedId={selectedProphetId}
            onSelect={(id) => {
              setSelectedProphetId(id);
              scrollToTop();
            }}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onJumpToMap={handleJumpToMap}
            onAskAbout={handleAskAbout}
            onOpenSirah={handleOpenSirah}
          />
        )}

        {section === "sirah" && (
          <SirahView
            selectedId={selectedSirahId}
            onSelect={(id) => {
              setSelectedSirahId(id);
              if (id && !readSirahIds.includes(id)) {
                setReadSirahIds((prev) => [...prev, id]);
              }
              scrollToTop();
            }}
            savedIds={savedIds}
            readSirahIds={readSirahIds}
            onToggleSave={handleToggleSave}
            onToggleRead={handleToggleReadSirah}
            onJumpToMap={handleJumpToMap}
            onAskAbout={handleAskAbout}
          />
        )}

        {section === "timeline" && (
          <TimelineView
            initialEventId={selectedTimelineEventId}
            onConsumeInitialEvent={() => setSelectedTimelineEventId(null)}
            onOpenProphet={handleOpenProphet}
            onOpenSirah={handleOpenSirah}
            onJumpToMap={handleJumpToMap}
          />
        )}

        {section === "map" && (
          <MapView
            selectedLocationId={selectedLocationId}
            onSelectLocation={setSelectedLocationId}
            onOpenProphet={handleOpenProphet}
            onOpenSirah={handleOpenSirah}
            onOpenTimelineEvent={handleOpenTimelineEvent}
          />
        )}

        {section === "explore" && (
          <ExploreAIView
            initialTab={aiTab}
            initialContext={askContext}
            onClearContext={() => setAskContext(null)}
          />
        )}

        {(section === "audit" || section === "saved") && (
          <AuditView
            mode={section}
            savedIds={savedIds}
            readSirahIds={readSirahIds}
            onToggleSave={handleToggleSave}
            onResetProgress={() => setReadSirahIds([])}
            onOpenProphet={handleOpenProphet}
            onOpenSirah={handleOpenSirah}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} onOpenAI={handleOpenAI} />
    </div>
  );
}
