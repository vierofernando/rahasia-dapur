import { Image } from 'expo-image'
import { Link } from 'expo-router'
import { Pressable, useWindowDimensions, View } from 'react-native'

export default function Header(props: any) {
  const { width } = useWindowDimensions()

  return (
    <View
      style={{
        backgroundColor: '#B0CCFF',
        width: '100%',
        height: 56,
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: 'black',
        borderStyle: 'dashed'
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          paddingVertical: 0,
          paddingHorizontal: width <= 800 ? 25 : 150,
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%'
        }}
      >
        <View
          style={{
            alignItems: 'center'
          }}
        >
          <Link
            href="/home"
            style={{
              fontSize: 24,
              fontFamily: 'HomemadeApple_400Regular'
            }}
          >
            Rahasia Dapur
          </Link>
        </View>
        {props.profile && (
          <View
            style={{
              width: 32,
              height: 32
            }}
          >
            <Link href="/profile" asChild>
              <Pressable>
                <View
                  style={{
                    borderRadius: 50,
                    borderWidth: 2,
                    borderColor: 'black',
                    borderStyle: 'dashed',
                    width: 37,
                    height: 37,
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                >
                  <Image
                    alt="Profile"
                    source={{
                      uri: props.profile?.image?.length
                        ? props.profile.image
                        : 'https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg'
                    }}
                    style={{
                      borderRadius: 50,
                      backgroundColor: 'white',
                      cursor: 'pointer',
                      width: 32,
                      height: 32
                    }}
                  ></Image>
                </View>
              </Pressable>
            </Link>
          </View>
        )}
      </View>
    </View>
  )
}
