'use client';
import SearchDialog from "@/components/search";
import { RootProvider } from 'fumadocs-ui/provider/next';
import { type ReactNode } from 'react';

/** Fumadocs' providers, with the static search dialog. */
export function Provider({ children }: { children: ReactNode }) {
  return <RootProvider search={{ SearchDialog }} theme={{ hotKey: false }}>{children}</RootProvider>;
}
