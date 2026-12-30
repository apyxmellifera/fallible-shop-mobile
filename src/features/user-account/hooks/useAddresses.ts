// src/features/user-account/hooks/useAddresses.ts

import { useEffect, useState } from 'react'
import { getAddresses, saveAddresses } from '../services/accountStorage'
import type { Address } from '../types'

export const useAddresses = () => {
  const [addresses, setAddresses] = useState<Address[] | null>(null)

  useEffect(() => {
    getAddresses().then(setAddresses)
  }, [])

  // Every change goes through here, so storage and state never disagree
  const persist = async (next: Address[]) => {
    await saveAddresses(next)
    setAddresses(next)
  }

  const addAddress = (address: Omit<Address, 'id' | 'isDefault'>) => {
    const current = addresses ?? []
    const created: Address = {
      ...address,
      id: String(Date.now()),
      isDefault: current.length === 0,
    }
    return persist([...current, created])
  }

  const deleteAddress = (id: string) => {
    const remaining = (addresses ?? []).filter((a) => a.id !== id)
    // If the default was removed, make the first remaining address the default
    if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
      remaining[0] = { ...remaining[0], isDefault: true }
    }
    return persist(remaining)
  }

  const setDefaultAddress = (id: string) =>
    persist((addresses ?? []).map((a) => ({ ...a, isDefault: a.id === id })))

  return { addresses, addAddress, deleteAddress, setDefaultAddress }
}