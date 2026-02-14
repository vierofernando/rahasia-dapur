import { TextInput } from 'react-native'

export default function Input(props: any) {
  return (
    <TextInput
      placeholderTextColor="#6C6659"
      style={{
        backgroundColor: '#ECDFC3',
        fontFamily: 'PlayfairDisplay_400Regular',
        fontSize: props.fontSize || 18,
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderWidth: 2,
        borderColor: 'black',
        borderStyle: 'dashed',
        borderRadius: 6,
        flex: 1
      }}
      {...props}
    />
  )
}
