import Body from '@/components/Body'
import { Text } from 'react-native'

export default function NotFound() {
  return (
    <Body profile={null} mainStyle={{
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <Text
        style={{
          fontSize: 24,
          margin: 0,
          fontFamily: 'PlayfairDisplay_700Bold_Italic'
        }}
      >
        404 Not Found: Halaman yang Anda tuju tidak tersedia.
      </Text>
    </Body>
  )
}
