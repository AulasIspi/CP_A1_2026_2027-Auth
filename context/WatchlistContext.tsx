import { animeCatalog } from '@/data/anime';
import { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';

type WatchlistContextValue = {
  savedIds: string[];
  toggleSaved: (id: string) => void;
};

const WatchlistContext = createContext<WatchlistContextValue | null>(null);

export function WatchlistProvider({ children }: PropsWithChildren) {
  const [savedIds, setSavedIds] = useState(() =>
    animeCatalog.filter((anime) => ['frieren', 'jujutsu-kaisen', 'demon-slayer'].includes(anime.id)).map((anime) => anime.id),
  );

  const value = useMemo(
    () => ({
      savedIds,
      toggleSaved: (id: string) =>
        setSavedIds((current) =>
          current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id],
        ),
    }),
    [savedIds],
  );

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>;
}

export function useWatchlist() {
  const context = useContext(WatchlistContext);

  if (!context) {
    throw new Error('useWatchlist must be used inside WatchlistProvider');
  }

  return context;
}
