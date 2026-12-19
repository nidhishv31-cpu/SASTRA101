import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { CHECKLIST_ITEMS, ReferenceImage } from '../data/handbookData';
import { syncMetaFromStorage } from '../utils/theme';

export type GenderTrack = 'boys' | 'girls';

interface HandbookContextValue {
  track: GenderTrack;
  setTrack: (track: GenderTrack) => void;
  checkedIds: string[];
  toggleCheckItem: (id: string) => void;
  resetChecklist: () => void;
  totalChecklistCount: number;
  activeChapter: string;
  setActiveChapter: (id: string) => void;
  lightboxImage: ReferenceImage | null;
  openLightbox: (image: ReferenceImage) => void;
  closeLightbox: () => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
}

const HandbookContext = createContext<HandbookContextValue | null>(null);

const TRACK_KEY = 'sastra101-track';
const CHECKLIST_KEY = 'sastra101-checklist';

function loadInitialTrack(): GenderTrack {
  try {
    const saved = localStorage.getItem(TRACK_KEY);
    return saved === 'girls' ? 'girls' : 'boys';
  } catch {
    return 'boys';
  }
}

function loadInitialChecklist(): string[] {
  try {
    const raw = localStorage.getItem(CHECKLIST_KEY);
    if (!raw) return ['doc-aadhaar', 'doc-marks'];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const validIds = new Set(CHECKLIST_ITEMS.map((i) => i.id));
      return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id));
    }
  } catch {
    // ignore storage errors
  }
  return ['doc-aadhaar', 'doc-marks'];
}

export function HandbookProvider({ children }: { children: React.ReactNode }) {
  const [track, setTrackState] = useState<GenderTrack>(loadInitialTrack);
  const [checkedIds, setCheckedIds] = useState<string[]>(loadInitialChecklist);
  const [activeChapter, setActiveChapter] = useState<string>('before-arrival');
  const [lightboxImage, setLightboxImage] = useState<ReferenceImage | null>(null);
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);

  const setTrack = useCallback((next: GenderTrack) => {
    setTrackState(next);
    try {
      localStorage.setItem(TRACK_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const toggleCheckItem = useCallback((id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(CHECKLIST_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const resetChecklist = useCallback(() => {
    setCheckedIds([]);
    try {
      localStorage.setItem(CHECKLIST_KEY, JSON.stringify([]));
    } catch {
      // ignore
    }
  }, []);

  const openLightbox = useCallback((image: ReferenceImage) => {
    setLightboxImage(image);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxImage(null);
  }, []);

  // Cross-tab color-scheme sync + Cmd/Ctrl+K shortcut
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme' || e.key === null) {
        syncMetaFromStorage();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };

    window.addEventListener('storage', onStorage);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const value = useMemo<HandbookContextValue>(
    () => ({
      track,
      setTrack,
      checkedIds,
      toggleCheckItem,
      resetChecklist,
      totalChecklistCount: CHECKLIST_ITEMS.length,
      activeChapter,
      setActiveChapter,
      lightboxImage,
      openLightbox,
      closeLightbox,
      paletteOpen,
      setPaletteOpen,
    }),
    [
      track,
      setTrack,
      checkedIds,
      toggleCheckItem,
      resetChecklist,
      activeChapter,
      lightboxImage,
      openLightbox,
      closeLightbox,
      paletteOpen,
    ],
  );

  return <HandbookContext.Provider value={value}>{children}</HandbookContext.Provider>;
}

export function useHandbook(): HandbookContextValue {
  const ctx = useContext(HandbookContext);
  if (!ctx) throw new Error('useHandbook must be used inside HandbookProvider');
  return ctx;
}
