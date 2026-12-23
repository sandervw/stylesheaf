'use client';
import { RootProvider } from 'fumadocs-ui/provider/next';
import dynamic from 'next/dynamic';
import { type ReactNode } from 'react';

// Loads after the page shows, because the search engine is large.
const SearchDialog = dynamic(() => import("@/components/search"), { ssr: false });

/** Fumadocs' providers, with the static search dialog. */
export function Provider({ children }: { children: ReactNode }) {
  return <RootProvider search={{ SearchDialog }} theme={{ hotKey: false }}>{children}</RootProvider>;
}
