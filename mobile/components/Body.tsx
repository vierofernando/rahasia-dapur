import { SafeAreaView } from 'react-native-safe-area-context'
import Header from './Header'
import Footer from './Footer'
import { ScrollView, useWindowDimensions, View } from 'react-native'

export default function Body(props: any) {
  const { width } = useWindowDimensions()

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: '#D6E5FF',
        overflow: 'hidden'
      }}
    >
      <Header profile={props.profile}></Header>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View
          style={{
            flex: 1,
            paddingVertical: 0,
            paddingHorizontal: width <= 800 ? 25 : 150,
            ...(props.mainStyle || {})
          }}
        >
          {props.children}
        </View>
      </ScrollView>
      <Footer></Footer>
    </SafeAreaView>
  )
}
