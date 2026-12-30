// src/features/search/hooks/useSearch.ts

import AsyncStorage from '@react-native-async-storage/async-storage'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { mockProducts } from '@/features/products/mockData'
import { buildSuggestions, rankProducts } from '../utils/search.utils'

export const SEARCH_HISTORY_KEY = 'search_history'
const MAX_HISTORY = 10
const DEBOUNCE_MS = 300

const parseHistory = (raw: string | null): string[] => {
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((t): t is string => typeof t === 'string') : []
  } catch {
    return []
  }
}

export const useSearch = () => {
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [history, setHistory] = useState<string[]>([])

  // Load saved searches once
  useEffect(() => {
    AsyncStorage.getItem(SEARCH_HISTORY_KEY)
      .then((raw) => setHistory(parseHistory(raw)))
      .catch(() => {})
  }, [])

  // Wait for typing to pause before searching, as the web does
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [query])

  const persist = useCallback((next: string[]) => {
    setHistory(next)
    AsyncStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(next)).catch(() => {})
  }, [])

  // Newest first, no case-insensitive duplicates, capped at ten
  const commitSearch = useCallback(
    (term: string) => {
      const clean = term.trim()
      if (!clean) return
      persist(
        [clean, ...history.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, MAX_HISTORY)
      )
    },
    [history, persist]
  )

  const removeRecentSearch = useCallback(
    (term: string) => persist(history.filter((t) => t !== term)),
    [history, persist]
  )

  const clearRecentSearches = useCallback(() => persist([]), [persist])

  const hasQuery = query.trim().length > 0
  const isSearching = query.trim() !== debouncedQuery.trim()

  const searchResults = useMemo(() => rankProducts(mockProducts, debouncedQuery), [debouncedQuery])
  const suggestions = useMemo(
    () => buildSuggestions(mockProducts, debouncedQuery, history),
    [debouncedQuery, history]
  )

  return {
    query,
    search: setQuery,
    hasQuery,
    isSearching,
    searchResults,
    suggestions,
    recentSearches: history,
    commitSearch,
    removeRecentSearch,
    clearRecentSearches,
  }
}