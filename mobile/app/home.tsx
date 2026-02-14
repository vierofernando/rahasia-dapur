import Body from '@/components/Body'
import Error from '@/components/Error'
import Loading from '@/components/Loading'
import TutorialList from '@/components/TutorialList'
import axiosClient from '@/lib/axios'
import { hasExpired } from '@/lib/token'
import { useAuthStore } from '@/stores/useAuthStore'
import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import { Text, View } from 'react-native'

export default function Home() {
  const [error, setError] = useState(null)
  const { token, user, hydrated, update } = useAuthStore()

  const [trending, setTrending] = useState(null)
  const [newest, setNewest] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (hydrated) {
      if (user === null || token === null || hasExpired(token)) {
        update({
          token: null,
          user: null
        })

        router.replace('/')
      } else {
        ;(async () => {
          try {
            const { data } = await axiosClient.get(
              '/api/tutorials?trending=true'
            )

            setTrending(data)
          } catch (err: any) {
            if (err?.response?.status === 401) {
              update({
                token: null,
                user: null
              })

              router.replace('/')
            } else {
              setError(
                err?.response?.data?.error ||
                  'Fetching tutorial trending gagal.'
              )
            }

            return
          }

          try {
            const { data } = await axiosClient.get('/api/tutorials')

            setNewest(data)
          } catch (err: any) {
            if (err?.response?.status === 401) {
              update({
                token: null,
                user: null
              })

              router.replace('/')
            } else {
              setError(
                err?.response?.data?.error || 'Fetching tutorial terbaru gagal.'
              )
            }

            return
          }

          setLoading(false)
        })()
      }
    }
  }, [update, token, user, hydrated])

  return (
    <Body
      profile={user}
      mainStyle={{
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column'
      }}
    >
      {loading ? (
        <>
          <Loading />
          <Error style={{ marginTop: 32 }} message={error}></Error>
        </>
      ) : (
        <>
          <View
            key="trending"
            style={{
              width: '100%'
            }}
          >
            <Text
              style={{
                userSelect: 'none',
                fontFamily: 'PlayfairDisplay_700Bold',
                fontSize: 32,
                paddingVertical: 16
              }}
            >
              Trending
            </Text>
            <TutorialList
              tutorials={trending}
              keyMapper={(id: string) => `trending-${id}`}
            />
          </View>
          <View
            key="newest"
            style={{
              width: '100%'
            }}
          >
            <Text
              style={{
                userSelect: 'none',
                fontFamily: 'PlayfairDisplay_700Bold',
                fontSize: 32,
                paddingVertical: 16
              }}
            >
              Terbaru
            </Text>
            <TutorialList
              tutorials={newest}
              keyMapper={(id: string) => `newest-${id}`}
            />
          </View>
        </>
      )}
    </Body>
  )
}
