import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'
import { Platform } from 'react-native'

function createAuthStorage(): {
  getItem: (key: string) => Promise<string | null>
  setItem: (key: string, value: string) => Promise<void>
  removeItem: (key: string) => Promise<void>
} {
  if (Platform.OS === 'web') {
    return {
      getItem: (key: string) => {
        if (typeof window === 'undefined') {
          return Promise.resolve(null)
        }
        return Promise.resolve(window.localStorage.getItem(key))
      },
      setItem: (key: string, value: string) => {
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(key, value)
        }
        return Promise.resolve()
      },
      removeItem: (key: string) => {
        if (typeof window !== 'undefined') {
          window.localStorage.removeItem(key)
        }
        return Promise.resolve()
      },
    }
  }

  return AsyncStorage
}

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || ''
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_KEY || ''

if (!supabaseUrl || !supabaseKey) {
  console.warn('⚠️ ATENCIÓN: Las credenciales de Supabase no están definidas.')
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    storage: createAuthStorage(),
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})
