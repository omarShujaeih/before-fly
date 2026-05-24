/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const WISHLIST_STORAGE_KEY = 'bf_wishlist'
const SELECTED_COUNTRY_STORAGE_KEY = 'bf_selected_country'

const WishlistContext = createContext(null)

function readJson(key, fallbackValue) {
  try {
    const storedValue = localStorage.getItem(key)
    return storedValue ? JSON.parse(storedValue) : fallbackValue
  } catch {
    localStorage.removeItem(key)
    return fallbackValue
  }
}

function persistWishlist(nextWishlist) {
  localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(nextWishlist))
}

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => readJson(WISHLIST_STORAGE_KEY, []))
  const [selectedCountry, setSelectedCountryState] = useState(() =>
    readJson(SELECTED_COUNTRY_STORAGE_KEY, null),
  )

  const setSelectedCountry = useCallback((country) => {
    setSelectedCountryState(country)

    if (country) {
      localStorage.setItem(SELECTED_COUNTRY_STORAGE_KEY, JSON.stringify(country))
    } else {
      localStorage.removeItem(SELECTED_COUNTRY_STORAGE_KEY)
    }
  }, [])

  const saveCountry = useCallback((country) => {
    if (!country?.code) return

    setWishlist((currentWishlist) => {
      const exists = currentWishlist.some((item) => item.code === country.code)
      const nextWishlist = exists
        ? currentWishlist.map((item) => (item.code === country.code ? country : item))
        : [country, ...currentWishlist]

      persistWishlist(nextWishlist)
      return nextWishlist
    })
    setSelectedCountry(country)
  }, [setSelectedCountry])

  const removeCountry = useCallback((countryCode) => {
    setWishlist((currentWishlist) => {
      const nextWishlist = currentWishlist.filter((item) => item.code !== countryCode)
      persistWishlist(nextWishlist)
      return nextWishlist
    })
  }, [])

  const clearWishlist = useCallback(() => {
    setWishlist([])
    localStorage.removeItem(WISHLIST_STORAGE_KEY)
  }, [])

  const value = useMemo(
    () => ({
      wishlist,
      selectedCountry,
      setSelectedCountry,
      saveCountry,
      removeCountry,
      clearWishlist,
    }),
    [clearWishlist, removeCountry, saveCountry, selectedCountry, setSelectedCountry, wishlist],
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const context = useContext(WishlistContext)

  if (!context) {
    throw new Error('useWishlist must be used inside WishlistProvider.')
  }

  return context
}
