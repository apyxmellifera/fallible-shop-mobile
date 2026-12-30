// src/features/products/utils/gridLayout.ts

import { useWindowDimensions } from 'react-native'

export const GRID_PADDING = 16
export const GRID_GAP = 12

// Width of one grid column: screen minus side padding and the gap, split in two.
// Each list row gets two of these slots, so an odd last item stays in the left column.
export const useGridCellWidth = () => {
  const { width } = useWindowDimensions()
  return (width - GRID_PADDING * 2 - GRID_GAP) / 2
}