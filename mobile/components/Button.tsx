import { Link } from 'expo-router'
import { useState } from 'react'
import { Pressable, Text, View } from 'react-native'

export default function Button(props: any) {
  const [isHovered, setIsHovered] = useState(false)

  const normalBackgroundColor = props.danger ? '#FF5858' : '#FFB3C7'
  const hoverBackgroundColor = props.danger ? '#C23838' : '#FF8BA9'

  const buttonStyle = {
    backgroundColor: isHovered ? hoverBackgroundColor : normalBackgroundColor,
    borderWidth: 2,
    borderColor: 'black',
    borderRadius: 8,
    transition: 0.2
  }

  const buttonPaddingStyle = {
    paddingVertical: 8,
    paddingHorizontal: 20
  }

  if (props.href) {
    return (
      <View
        style={{
          borderStyle: 'dashed',
          cursor: 'pointer',
          ...buttonStyle,
          ...(props.extraStyle || {})
        }}
      >
        <Link href={props.href} style={buttonPaddingStyle} asChild>
          <Pressable
            onHoverIn={() => setIsHovered(true)}
            onHoverOut={() => setIsHovered(false)}
            {...props}
          >
            <Text
              style={{
                fontSize: 16,
                fontFamily: props.fontFamily || 'PlayfairDisplay_700Bold',
                textAlign: 'center'
              }}
            >
              {props.text}
            </Text>
          </Pressable>
        </Link>
      </View>
    )
  } else {
    return (
      <Pressable
        onHoverIn={() => setIsHovered(true)}
        onHoverOut={() => setIsHovered(false)}
        style={{
          borderStyle: 'dashed',
          cursor: 'pointer',
          ...buttonPaddingStyle,
          ...buttonStyle,
          ...(props.extraStyle || {})
        }}
        {...props}
      >
        <Text
          style={{
            fontSize: 16,
            fontFamily: props.fontFamily || 'PlayfairDisplay_700Bold',
            textAlign: 'center'
          }}
        >
          {props.text}
        </Text>
      </Pressable>
    )
  }
}
