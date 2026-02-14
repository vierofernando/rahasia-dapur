import { Text } from 'react-native'

export default function Loading() {
  return (
    <Text
      style={{
        fontSize: 32,
        fontFamily: 'PlayfairDisplay_700Bold_Italic',
        userSelect: 'none'
      }}
    >
      Memuat...
    </Text>
  )
}
