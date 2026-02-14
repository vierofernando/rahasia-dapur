import { Stack } from 'expo-router'
import 'react-native-reanimated'

import { GestureHandlerRootView } from 'react-native-gesture-handler'

import { useFonts } from '@expo-google-fonts/homemade-apple/useFonts'

import { HomemadeApple_400Regular } from '@expo-google-fonts/homemade-apple/400Regular'
import { PlayfairDisplay_400Regular } from '@expo-google-fonts/playfair-display/400Regular'
import { PlayfairDisplay_400Regular_Italic } from '@expo-google-fonts/playfair-display/400Regular_Italic'
import { PlayfairDisplay_700Bold } from '@expo-google-fonts/playfair-display/700Bold'
import { PlayfairDisplay_700Bold_Italic } from '@expo-google-fonts/playfair-display/700Bold_Italic'
import { CrimsonText_700Bold } from '@expo-google-fonts/crimson-text/700Bold'
import { MaterialIcons_400Regular } from '@expo-google-fonts/material-icons/400Regular'
import { useAuthStore } from '@/stores/useAuthStore'
import { useEffect } from 'react'
import { setToken } from '@/lib/axios'

export default function RootLayout() {
  const { token, hydrated } = useAuthStore()

  useEffect(() => {
    if (hydrated) {
      setToken(token)
    }
  }, [token, hydrated])

  const [fontsLoaded] = useFonts({
    HomemadeApple_400Regular,
    PlayfairDisplay_400Regular,
    PlayfairDisplay_400Regular_Italic,
    PlayfairDisplay_700Bold,
    PlayfairDisplay_700Bold_Italic,
    CrimsonText_700Bold,
    MaterialIcons_400Regular
  })

  if (!fontsLoaded) {
    return null
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack
        screenOptions={{
          headerShown: false
        }}
      />
    </GestureHandlerRootView>
  )
}
