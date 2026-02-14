import { Image } from 'expo-image'
import { Text, View } from 'react-native'
import Button from './Button'

export default function Tutorial(props: any) {
  return (
    <View
      key={props.customKey}
      style={{
        backgroundColor: '#FFF2D5',
        borderWidth: 2,
        borderColor: 'black',
        borderStyle: 'dashed',
        borderRadius: 8,
        flexDirection: 'column',
        flexGrow: 1,
        flexShrink: 1,
        flexBasis: 275
      }}
    >
      <View
        style={{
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
            maxHeight: 300,
            borderTopLeftRadius: 8,
            borderTopRightRadius: 8,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0
          }}
          source={{
            uri: props.media?.length
              ? props.media
              : 'https://www.cams-it.com/wp-content/uploads/2015/05/default-placeholder-300x200.png'
          }}
        ></Image>
      </View>
      <View
        style={{
          padding: 16,
          flexGrow: 1,
          flexDirection: 'column',
          gap: 32,
          justifyContent: 'space-between'
        }}
      >
        <View>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={{
              margin: 0,
              marginTop: -4,
              marginBottom: -8,
              color: '#EF3240',
              fontSize: 32,
              fontFamily: 'HomemadeApple_400Regular',
              overflow: 'hidden',
              userSelect: 'none'
            }}
          >
            {props.title}
          </Text>
          <View
            style={{
              flexDirection: 'column',
              gap: 4
            }}
          >
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={{
                margin: 0,
                fontFamily: 'PlayfairDisplay_700Bold',
                userSelect: 'none'
              }}
            >
              @{props.author} · Dilihat {props.views.toLocaleString('id')} kali
            </Text>
            {props.description?.length ? (
              <Text
                style={{
                  margin: 0,
                  fontFamily: 'PlayfairDisplay_400Regular_Italic',
                  userSelect: 'none'
                }}
              >
                {props.description}
              </Text>
            ) : null}
          </View>
        </View>
        <Button
          extraStyle={{
            alignSelf: 'flex-end'
          }}
          text="Lihat"
          href={`/tutorial/${props.id}`}
        ></Button>
      </View>
    </View>
  )
}
