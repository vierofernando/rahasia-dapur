import { Text, useWindowDimensions, View } from 'react-native'

export default function Footer() {
  const { width } = useWindowDimensions()

  return (
    <View
      style={{
        backgroundColor: '#B0CCFF',
        width: '100%',
        height: 56,
        alignItems: 'center',
        borderTopWidth: 2,
        borderTopColor: 'black',
        borderStyle: 'dashed',
        justifyContent: 'center'
      }}
    >
      <Text
        style={{
          paddingVertical: 0,
          paddingHorizontal: width <= 800 ? 25 : 150,
          fontStyle: 'italic',
          userSelect: 'none',
          fontFamily: 'PlayfairDisplay_400Regular_Italic'
        }}
      >
        Copyright © {new Date().getFullYear()} Viero Fernando. All rights
        reserved.
      </Text>
    </View>
  )
}
