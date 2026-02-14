import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      hydrated: false,
      update: (props: any) => set(props)
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state: any) => ({
        user: state.user,
        token: state.token
      }),
      onRehydrateStorage: () => () => {
        useAuthStore.setState({ hydrated: true })
      }
    }
  )
)
