import Body from '@/components/Body'
import Button from '@/components/Button'
import { hasExpired } from '@/lib/token'
import { useAuthStore } from '@/stores/useAuthStore'
import { router } from 'expo-router'
import { useEffect } from 'react'
import { Text, useWindowDimensions, View } from 'react-native'

export default function Hero() {
  const { token, user, hydrated } = useAuthStore()

  useEffect(() => {
    if (hydrated && user !== null && token !== null && !hasExpired(token)) {
      router.replace('/home')
    }
  }, [token, user, hydrated])

  const { width } = useWindowDimensions()

  return (
    <Body
      profile={user}
      mainStyle={{
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <View
        style={{
          backgroundColor: '#FFF2D5',
          padding: 32,
          borderWidth: 2,
          borderColor: 'black',
          borderStyle: 'dashed',
          borderRadius: 8
        }}
      >
        <View
          style={{
            flexDirection: 'column',
            alignItems: width > 760 ? 'flex-start' : 'center'
          }}
        >
          <Text
            style={{
              margin: 0,
              fontSize: width > 1300 ? 20 : 16,
              fontFamily: 'PlayfairDisplay_700Bold_Italic',
              userSelect: 'none'
            }}
          >
            Selamat datang di
          </Text>
          <Text
            style={{
              margin: 0,
              marginTop: -4,
              color: '#EF3240',
              fontSize:
                width > 1300 ? 120 : width > 1000 ? 80 : width > 760 ? 48 : 24,
              fontFamily: 'HomemadeApple_400Regular',
              userSelect: 'none'
            }}
          >
            Rahasia Dapur
          </Text>
        </View>
        <View
          style={{
            marginTop: 16,
            flexDirection: width > 760 ? 'row' : 'column',
            justifyContent: 'space-between',
            alignItems: width > 760 ? 'flex-end' : 'center',
            gap: width > 760 ? 0 : 32
          }}
        >
          <Text
            style={{
              fontSize: width > 1000 ? 20 : 16,
              margin: 0,
              fontFamily: 'PlayfairDisplay_400Regular',
              paddingRight: width > 760 ? 48 : 0,
              textAlign: width > 760 ? 'left' : 'center',
              userSelect: 'none'
            }}
          >
            Forum utama untuk berbagi tutorial memasak berbagai resep makanan,
            baik amatir maupun profesional.
          </Text>
          <View
            style={{
              flexDirection: width > 760 ? 'column' : 'column-reverse',
              gap: 8
            }}
          >
            <Text
              style={{
                margin: 0,
                textAlign: width > 760 ? 'right' : 'center',
                fontFamily: 'PlayfairDisplay_400Regular',
                userSelect: 'none'
              }}
            >
              Gabung sekarang!
            </Text>
            <View
              style={{
                flexDirection: 'row',
                gap: 16
              }}
            >
              <Button text="Masuk" href="/login"></Button>
              <Button text="Daftar" href="/signup"></Button>
            </View>
          </View>
        </View>
      </View>
    </Body>
  )
}
