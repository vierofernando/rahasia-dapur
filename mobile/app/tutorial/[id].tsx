import Body from '@/components/Body'
import Error from '@/components/Error'
import Loading from '@/components/Loading'
import axiosClient from '@/lib/axios'
import { hasExpired } from '@/lib/token'
import { useAuthStore } from '@/stores/useAuthStore'
import { Image } from 'expo-image'
import { router, useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'
import {
  type StyleProp,
  Text,
  type TextStyle,
  useWindowDimensions,
  View
} from 'react-native'

const headingStyles: StyleProp<TextStyle> = {
  margin: 0,
  marginTop: -4,
  marginBottom: -8,
  color: '#EF3240',
  fontFamily: 'HomemadeApple_400Regular',
  overflow: 'hidden',
  userSelect: 'none'
}

function NumberedList(props: any) {
  return (
    <View
      style={{
        flexDirection: 'column'
      }}
    >
      <Text
        style={{
          fontSize: 20,
          ...(headingStyles as object)
        }}
      >
        {props.title}
      </Text>
      <View
        style={{
          flexDirection: 'column',
          marginTop: 8,
          gap: 8
        }}
      >
        {props.elements.map((element: any, index: number) => (
          <View
            key={props.keyMapper(index)}
            style={{
              userSelect: 'none',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8
            }}
          >
            <View
              style={{
                backgroundColor: '#FF5858',
                borderRadius: 50,
                width: 22,
                height: 22,
                borderWidth: 2,
                borderColor: 'black',
                borderStyle: 'dashed',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  fontFamily: 'CrimsonText_700Bold'
                }}
              >
                {index + 1}
              </Text>
            </View>
            <Text
              style={{
                fontSize: 16,
                fontFamily: 'PlayfairDisplay_400Regular'
              }}
            >
              {element}
            </Text>
          </View>
        ))}
      </View>
    </View>
  )
}

export default function TutorialPage() {
  const { id } = useLocalSearchParams<{ id: string }>()

  const [error, setError] = useState(null)
  const { token, user, hydrated, update } = useAuthStore()

  const [tutorial, setTutorial] = useState(null)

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
            const { data } = await axiosClient.get(`/api/tutorials/${id}`)

            setTutorial(data)
          } catch (err: any) {
            if (err?.response?.status === 401) {
              update({
                token: null,
                user: null
              })

              router.replace('/')
            } else {
              setError(err?.response?.data?.error || 'Fetching tutorial gagal.')
            }
          }
        })()
      }
    }
  }, [update, id, token, user, hydrated])

  const { width } = useWindowDimensions()

  return (
    <Body
      profile={user}
      mainStyle={
        tutorial === null
          ? {
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'column'
            }
          : {
              alignItems: 'center'
            }
      }
    >
      {tutorial === null ? (
        <>
          <Loading />
          <Error style={{ marginTop: '2em' }} message={error}></Error>
        </>
      ) : (
        <View
          style={{
            marginVertical: 48,
            marginHorizontal: 0,
            backgroundColor: '#FFF2D5',
            borderWidth: 2,
            borderColor: 'black',
            borderStyle: 'dashed',
            borderRadius: 8,
            width: width > 1100 ? 800 : '100%',
            flexDirection: 'column'
          }}
        >
          <View
            key="tutorial-preview"
            style={{
              width: '100%',
              borderTopLeftRadius: 8,
              borderTopRightRadius: 8,
              borderBottomLeftRadius: 0,
              borderBottomRightRadius: 0,
              borderBottomWidth: 2,
              borderColor: 'black',
              borderStyle: 'dashed'
            }}
          >
            <Image
              alt="Tutorial preview"
              style={{
                width: '100%',
                aspectRatio: 3 / 2,
                borderTopLeftRadius: 8,
                borderTopRightRadius: 8,
                borderBottomLeftRadius: 0,
                borderBottomRightRadius: 0
              }}
              source={{
                uri: (tutorial as any).media?.length
                  ? (tutorial as any).media
                  : 'https://www.cams-it.com/wp-content/uploads/2015/05/default-placeholder-300x200.png'
              }}
            ></Image>
          </View>
          <View
            key="tutorial-content"
            style={{
              padding: 24,
              flexDirection: 'column',
              gap: 16
            }}
          >
            <View
              style={{
                flexDirection: 'column'
              }}
            >
              <Text
                numberOfLines={1}
                ellipsizeMode="tail"
                style={{
                  fontSize: 24,
                  ...(headingStyles as object)
                }}
              >
                {(tutorial as any).name}
              </Text>
              <View
                style={{
                  flexDirection: 'column'
                }}
              >
                <Text
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  style={{
                    fontSize: 16,
                    fontFamily: 'PlayfairDisplay_700Bold',
                    overflow: 'hidden',
                    userSelect: 'none'
                  }}
                >
                  @{(tutorial as any).owner.name} · Dilihat{' '}
                  {(tutorial as any).views} kali
                </Text>
                {(tutorial as any).description?.length ? (
                  <Text
                    style={{
                      fontSize: 16,
                      fontFamily: 'PlayfairDisplay_400Regular_Italic',
                      overflow: 'hidden',
                      userSelect: 'none'
                    }}
                  >
                    {(tutorial as any).description}
                  </Text>
                ) : null}
              </View>
            </View>
            <NumberedList
              title="Bahan yang dibutuhkan"
              elements={(tutorial as any).ingredients}
              keyMapper={(id: string) => `ingredient-${id}`}
            />
            <NumberedList
              title="Cara membuat"
              elements={(tutorial as any).steps}
              keyMapper={(id: string) => `step-${id}`}
            />
          </View>
        </View>
      )}
    </Body>
  )
}
