import Body from '@/components/Body'
import Button from '@/components/Button'
import Error from '@/components/Error'
import Input from '@/components/Input'
import axiosClient from '@/lib/axios'
import { hasExpired } from '@/lib/token'
import { useAuthStore } from '@/stores/useAuthStore'
import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import { Text, View } from 'react-native'

export default function EditProfile() {
  const [error, setError] = useState(null)
  const { token, user, hydrated, update } = useAuthStore()

  const [name, setName] = useState('')
  const [bio, setBio] = useState('')
  const [image, setImage] = useState('')

  useEffect(() => {
    if (hydrated) {
      if (user === null || token === null || hasExpired(token)) {
        update({
          token: null,
          user: null
        })

        router.replace('/')
      } else {
        setName(user.name)
        setBio(user.bio)
        setImage(user.image)
      }
    }
  }, [update, token, user, hydrated])

  const onSubmit = async () => {
    try {
      await axiosClient.put('/api/users', {
        name,
        bio,
        image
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
        setError(err?.response?.data?.error || 'Sunting profil gagal.')
      }
    }
  }

  return (
    <Body
      profile={user}
      mainStyle={{
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column'
      }}
    >
      <View
        style={{
          backgroundColor: '#FFF2D5',
          padding: 32,
          borderWidth: 2,
          borderColor: 'black',
          borderStyle: 'dashed',
          borderRadius: 8
        }}
      >
        <Text
          style={{
            fontFamily: 'HomemadeApple_400Regular',
            fontSize: 20,
            marginTop: -4,
            marginBottom: 8,
            color: '#EF3240',
            userSelect: 'none'
          }}
        >
          Sunting profil Anda
        </Text>
        <View
          style={{
            flexDirection: 'column',
            gap: 12
          }}
        >
          <View
            style={{
              flexDirection: 'column',
              gap: 8
            }}
          >
            <Input
              placeholder="Nama"
              autoCorrect={false}
              value={name}
              onChangeText={setName}
            ></Input>
            <Input
              placeholder="Biografi"
              autoCorrect={true}
              value={bio}
              onChangeText={setBio}
            ></Input>
            <Input
              placeholder="Tautan gambar profil (opsional)"
              autoCorrect={false}
              value={image}
              onChangeText={setImage}
            ></Input>
          </View>
          <Button
            extraStyle={{
              marginLeft: 'auto',
              marginTop: 16
            }}
            text="Sunting"
            onPress={onSubmit}
          ></Button>
        </View>
      </View>
      <Error style={{ marginTop: 32 }} message={error}></Error>
    </Body>
  )
}
