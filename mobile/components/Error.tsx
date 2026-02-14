import { Text, View } from 'react-native'

export default function Error(props: any) {
  if (!props.message?.trim()) {
    return null
  }

  return (
    <View
      style={{
        backgroundColor: '#FF5858',
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderWidth: 2,
        borderColor: 'black',
        borderStyle: 'dashed',
        borderRadius: 8,
        ...(props.style || {})
      }}
    >
      <Text
        style={{
          fontSize: 16,
          fontFamily: 'PlayfairDisplay_400Regular'
        }}
      >
        <Text
          style={{
            fontSize: 16,
            fontFamily: 'PlayfairDisplay_700Bold'
          }}
        >
          Error:{' '}
        </Text>
        {props.message}
      </Text>
    </View>
  )
}
