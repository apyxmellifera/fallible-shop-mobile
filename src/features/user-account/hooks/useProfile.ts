// src/features/user-account/hooks/useProfile.ts

import { useEffect, useState } from 'react'
import { DEFAULT_PROFILE } from '../constants'
import { getProfile, saveProfile } from '../services/accountStorage'
import type { Profile } from '../types'

export const useProfile = () => {
  const [profile, setProfile] = useState<Profile | null>(null)

  useEffect(() => {
    getProfile({ ...DEFAULT_PROFILE }).then(setProfile)
  }, [])

  const updateProfile = async (next: Profile) => {
    await saveProfile(next)
    setProfile(next)
  }

  return { profile, updateProfile }
}