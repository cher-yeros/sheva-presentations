import { createContext, useContext, type ReactNode } from 'react'
import type { DeckLayout } from '../hooks/useViewportMode'

const LayoutContext = createContext<DeckLayout>('stage')

export function LayoutProvider({
  layout,
  children,
}: {
  layout: DeckLayout
  children: ReactNode
}) {
  return (
    <LayoutContext.Provider value={layout}>{children}</LayoutContext.Provider>
  )
}

export function useDeckLayout(): DeckLayout {
  return useContext(LayoutContext)
}

export function useIsFluidLayout(): boolean {
  return useContext(LayoutContext) === 'fluid'
}
