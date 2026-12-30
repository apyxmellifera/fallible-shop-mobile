// src/features/user-account/hooks/usePreferences.ts

import { useEffect, useState } from 'react'
import { DEFAULT_PREFERENCES } from '../constants'
import { getPreferences, savePreferences } from '../services/accountStorage'
import type { UserPreferences } from '../types'

export const usePreferences = () => {
  const [preferences, setPreferences] = useState<UserPreferences | null>(null)

  useEffect(() => {
    getPreferences({ ...DEFAULT_PREFERENCES }).then(setPreferences)
  }, [])

  const updatePreferences = async (next: UserPreferences) => {
    await savePreferences(next)
    setPreferences(next)
  }

  return { preferences, updatePreferences }
}