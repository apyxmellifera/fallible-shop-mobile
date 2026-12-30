// src/routes/useAppNavigation.ts

import { usePathname, useRouter, type Href } from 'expo-router'
import { useCallback } from 'react'
import { useAuthStore } from '@/features/auth/store'
import { ROUTES } from './constants'

// Taps closer together than this count as one tap
const GUARD_MS = 400

// Module scope: every component shares the same timestamp
let lastNavigation = 0

const allowNavigation = () => {
  const now = Date.now()
  if (now - lastNavigation < GUARD_MS) return false
  lastNavigation = now
  return true
}

// Screens that need a signed-in user, matching the web's requireAuth routes
const PROTECTED_PATHS = [ROUTES.CHECKOUT, ROUTES.ORDERS, ROUTES.WISHLIST]
const isProtected = (path: string) =>
  PROTECTED_PATHS.includes(path as (typeof PROTECTED_PATHS)[number]) ||
  path.startsWith('/order-confirmation/')

// Turns an Href into the concrete path it opens, e.g. /products/[id] + { id: '5' } -> /products/5
const toPath = (href: Href): string => {
  if (typeof href === 'string') return href.split('?')[0]
  const { pathname, params } = href as { pathname: string; params?: Record<string, string> }
  let path = pathname
  Object.entries(params ?? {}).forEach(([key, value]) => {
    path = path.replace(`[${key}]`, value)
  })
  return path
}

export const useAppNavigation = () => {
  const router = useRouter()
  const currentPath = usePathname()

  const go = useCallback(
    (href: Href, options?: { replace?: boolean }) => {
      let target: Href = href
      let targetPath = toPath(href)

      // Signed out and asking for a protected screen: go to Login instead, once
      if (isProtected(targetPath) && !useAuthStore.getState().isAuthenticated) {
        targetPath = ROUTES.LOGIN
        target = `${ROUTES.LOGIN}?from=${encodeURIComponent(toPath(href))}`
      }

      // Already on the target screen: do nothing, so repeated taps can't stack copies
      if (targetPath === currentPath) return
      if (!allowNavigation()) return

      if (options?.replace) router.replace(target)
      else router.navigate(target)
    },
    [router, currentPath]
  )

  const back = useCallback(() => {
    if (!router.canGoBack()) return
    if (!allowNavigation()) return
    router.back()
  }, [router])

  return { go, back, canGoBack: router.canGoBack() }
}