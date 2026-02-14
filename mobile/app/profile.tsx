import Body from '@/components/Body'
import Button from '@/components/Button'
import Error from '@/components/Error'
import Loading from '@/components/Loading'
import TutorialList from '@/components/TutorialList'
import axiosClient from '@/lib/axios'
import { hasExpired } from '@/lib/token'
import { useAuthStore } from '@/stores/useAuthStore'
import { Image } from 'expo-image'
import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import { Text, useWindowDimensions, View } from 'react-native'

export default function Profile() {
  const [error, setError] = useState(null)
  const { token, user, hydrated, update } = useAuthStore()

  const [profile, setProfile] = useState(null)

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
            const { data } = await axiosClient.get('/api/users/me')

            setProfile(data)
          } catch (err: any) {
            if (err?.response?.status === 401) {
              update({
                token: null,
                user: null
              })

              router.replace('/')
            } else {
              setError(
                err?.response?.data?.error || 'Fetching data profil gagal.'
              )
            }
          }
        })()
      }
    }
  }, [update, token, user, hydrated])

  const { width } = useWindowDimensions()

  return (
    <Body profile={user}>
      {profile === null ? (
        <>
          <Loading />
          <Error style={{ marginTop: 32 }} message={error} />
        </>
      ) : (
        <>
          <View
            key="profile"
            style={{
              marginTop: 32,
              width: '100%',
              backgroundColor: '#FFF2D5',
              padding: 32,
              borderWidth: 2,
              borderColor: 'black',
              borderStyle: 'dashed',
              borderRadius: 8,
              flexDirection: width > 1440 ? 'row' : 'column',
              gap: 32
            }}
          >
            <View
              style={{
                flexDirection: width > 780 ? 'row' : 'column',
                alignItems: 'center',
                gap: 24,
                minWidth: width > 1070 ? 'auto' : 0
              }}
            >
              <View
                key="avatar"
                style={{
                  borderRadius: 50,
                  borderWidth: 2,
                  borderColor: 'black',
                  borderStyle: 'dashed',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <Image
                  alt="Profile avatar"
                  source={{
                    uri: (profile as any).image?.length
                      ? (profile as any).image
                      : 'https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg'
                  }}
                  style={{
                    borderRadius: 50,
                    backgroundColor: 'white',
                    cursor: 'pointer',
                    width: 96,
                    height: 96
                  }}
                ></Image>
              </View>
              <View
                key="info"
                style={{
                  flexDirection: 'column',
                  gap: 0,
                  maxWidth: width > 1000 ? 500 : width > 460 ? 300 : 200
                }}
              >
                <Text
                  key="username"
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  style={{
                    margin: 0,
                    userSelect: 'none',
                    overflow: 'hidden',
                    fontSize: 32,
                    fontFamily: 'PlayfairDisplay_700Bold',
                    textAlign: width > 780 ? 'left' : 'center'
                  }}
                >
                  @{(profile as any).name}
                </Text>
                {(profile as any).bio?.length ? (
                  <Text
                    key="biography"
                    numberOfLines={1}
                    ellipsizeMode="tail"
                    style={{
                      margin: 0,
                      userSelect: 'none',
                      overflow: 'hidden',
                      fontSize: 16,
                      fontFamily: 'PlayfairDisplay_400Regular_Italic',
                      textAlign: width > 780 ? 'left' : 'center'
                    }}
                  >
                    {(profile as any).bio}
                  </Text>
                ) : null}
              </View>
            </View>
            <View
              style={{
                marginBottom: width > 870 ? 'auto' : 0,
                flexDirection: width > 870 ? 'row' : 'column',
                gap: 16,
                marginLeft: width > 870 ? 'auto' : 0,
                width: width > 870 ? 'auto' : '100%'
              }}
            >
              <Button
                extraStyle={{ width: width > 870 ? 'auto' : '100%' }}
                text="Sunting profil"
                href="/editprofile"
              ></Button>
              <Button
                extraStyle={{ width: width > 870 ? 'auto' : '100%' }}
                text="Keluar"
                onPress={() => {
                  update({
                    token: null,
                    user: null
                  })

                  router.replace('/')
                }}
              ></Button>
              <Button
                extraStyle={{ width: width > 870 ? 'auto' : '100%' }}
                danger={true}
                text="Hapus akun"
                onPress={async () => {
                  try {
                    axiosClient.delete('/api/users')
                  } catch {}

                  update({
                    token: null,
                    user: null
                  })

                  router.replace('/')
                }}
              ></Button>
            </View>
          </View>
          <View
            key="profile-tutorials"
            style={{
              width: '100%'
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                width: '100%',
                justifyContent: 'space-between',
                marginVertical: 24,
                marginHorizontal: 0,
                alignItems: 'center'
              }}
            >
              <Text
                style={{
                  userSelect: 'none',
                  margin: 0,
                  fontSize: width > 400 ? 32 : 24,
                  fontFamily: 'PlayfairDisplay_700Bold'
                }}
              >
                Tutorial Anda
              </Text>
              <Button text="Tambah" href="/newtutorial"></Button>
            </View>
            <TutorialList
              tutorials={(profile as any).tutorials}
              author={(profile as any).name}
              keyMapper={(id: string) => id}
            />
          </View>
        </>
      )}
    </Body>
  )
}
