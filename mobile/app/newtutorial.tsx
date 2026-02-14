import Body from '@/components/Body'
import Button from '@/components/Button'
import Error from '@/components/Error'
import Input from '@/components/Input'
import axiosClient from '@/lib/axios'
import { hasExpired } from '@/lib/token'
import { useAuthStore } from '@/stores/useAuthStore'
import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import {
  type StyleProp,
  Text,
  type TextStyle,
  useWindowDimensions,
  View
} from 'react-native'

const headingStyles: StyleProp<TextStyle> = {
  margin: 0,
  marginTop: -4,
  marginBottom: -8,
  color: '#EF3240',
  fontFamily: 'HomemadeApple_400Regular',
  overflow: 'hidden',
  userSelect: 'none'
}

function TutorialForm(props: any) {
  const title = (
    <Text
      numberOfLines={1}
      ellipsizeMode="tail"
      style={{
        fontSize: props.width > 670 ? 24 : 16,
        ...(headingStyles as object)
      }}
    >
      {props.title}
    </Text>
  )

  const updateElement = (index: number, element: string) => {
    const newElements = [...props.elements]
    newElements[index] = element

    props.setElements(newElements)
  }

  const removeElement = (index: number) =>
    props.setElements(
      props.elements.length === 1
        ? ['']
        : props.elements.filter((_: any, i: number) => i !== index)
    )

  return (
    <View
      style={{
        flexDirection: 'column',
        gap: 12
      }}
    >
      {props.additive ? (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 32
          }}
        >
          {title}
          <Button
            text={props.width > 525 ? 'Tambah' : String.fromCodePoint(57669)}
            extraStyle={{
              width: props.width > 525 ? 116 : 'auto'
            }}
            fontFamily={
              props.width > 525
                ? 'PlayfairDisplay_700Bold'
                : 'MaterialIcons_400Regular'
            }
            onPress={() => props.setElements([...props.elements, ''])}
          ></Button>
        </View>
      ) : (
        title
      )}
      <View
        style={{
          flexDirection: 'column',
          gap: 8
        }}
      >
        {props.additive
          ? props.elements.map((element: string, index: number) => (
              <View
                key={props.keyMapper(index)}
                style={{
                  flexDirection: 'row',
                  gap: 16
                }}
              >
                <Input
                  placeholder={props.placeholder}
                  autoCorrect={true}
                  value={element}
                  onChangeText={(text: string) => updateElement(index, text)}
                  fontSize={props.width > 525 ? 18 : 12}
                />
                <Button
                  text={
                    props.width > 525 ? 'Hapus' : String.fromCodePoint(59506)
                  }
                  danger={true}
                  extraStyle={{
                    width: props.width > 525 ? 116 : 'auto'
                  }}
                  fontFamily={
                    props.width > 525
                      ? 'PlayfairDisplay_700Bold'
                      : 'MaterialIcons_400Regular'
                  }
                  onPress={() => removeElement(index)}
                />
              </View>
            ))
          : props.children}
      </View>
    </View>
  )
}

export default function NewTutorial() {
  const [error, setError] = useState(null)
  const { token, user, hydrated, update } = useAuthStore()

  useEffect(() => {
    if (hydrated && (user === null || token === null || hasExpired(token))) {
      update({
        token: null,
        user: null
      })

      router.replace('/')
    }
  }, [update, token, user, hydrated])

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [media, setMedia] = useState('')

  const [ingredients, setIngredients] = useState([''])
  const [steps, setSteps] = useState([''])

  const submit = async () => {
    try {
      await axiosClient.post('/api/tutorials', {
        name,
        description,
        media,
        ingredients,
        steps
      })

      router.replace('/profile')
    } catch (err: any) {
      if (err?.response?.status === 401) {
        update({
          token: null,
          user: null
        })

        router.replace('/')
      } else {
        setError(err?.response?.data?.error || 'Penambahan tutorial gagal.')
      }
    }
  }

  const { width } = useWindowDimensions()

  return (
    <Body
      profile={user}
      mainStyle={{
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <View
        style={{
          marginVertical: 32,
          marginHorizontal: 0,
          backgroundColor: '#FFF2D5',
          padding: width > 400 ? 32 : 24,
          borderWidth: 2,
          borderColor: 'black',
          borderStyle: 'dashed',
          borderRadius: 8,
          width: width > 1100 ? 800 : '100%'
        }}
      >
        <Text
          style={{
            fontSize: width > 670 ? 32 : width > 375 ? 24 : 16,
            marginBottom: 16,
            ...(headingStyles as object)
          }}
        >
          Bagikan resep Anda
        </Text>
        <View
          style={{
            flexDirection: 'column',
            gap: 20
          }}
        >
          <TutorialForm title="Informasi umum" width={width}>
            <Input
              placeholder="Judul"
              autoCorrect={true}
              value={name}
              onChangeText={setName}
              fontSize={width > 525 ? 18 : 12}
            ></Input>
            <Input
              placeholder="Deskripsi"
              autoCorrect={true}
              value={description}
              onChangeText={setDescription}
              fontSize={width > 525 ? 18 : 12}
            ></Input>
            <Input
              placeholder="Tautan gambar (opsional)"
              autoCorrect={false}
              value={media}
              onChangeText={setMedia}
              fontSize={width > 525 ? 18 : 12}
            ></Input>
          </TutorialForm>
          <TutorialForm
            title="Bahan yang dibutuhkan"
            placeholder="Nama bahan"
            additive={true}
            elements={ingredients}
            setElements={setIngredients}
            keyMapper={(id: string) => `ingredient-${id}`}
            width={width}
          />
          <TutorialForm
            title="Cara membuat"
            placeholder="Tahap resep"
            additive={true}
            elements={steps}
            setElements={setSteps}
            keyMapper={(id: string) => `step-${id}`}
            width={width}
          />
          <Button
            extraStyle={{ width: 116, marginLeft: 'auto' }}
            text="Bagikan"
            onPress={submit}
          ></Button>
        </View>
      </View>
      <Error style={{ marginBottom: '2em' }} message={error}></Error>
    </Body>
  )
}
