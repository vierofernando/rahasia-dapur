import { View } from 'react-native'
import Tutorial from './Tutorial'

export default function TutorialList(props: any) {
  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
        marginBottom: 32,
        flex: 1
      }}
    >
      {props.tutorials.map((tutorial: any) => (
        <Tutorial
          id={tutorial._id}
          key={props.keyMapper(tutorial._id)}
          customKey={props.keyMapper(tutorial._id)}
          title={tutorial.name}
          description={tutorial.description}
          media={tutorial.media}
          author={props.author || tutorial.owner.name}
          views={tutorial.views}
        ></Tutorial>
      ))}
    </View>
  )
}
