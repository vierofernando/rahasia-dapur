import Body from '@/components/Body'
import Button from '@/components/Button'
import Error from '@/components/Error'
import Input from '@/components/Input'
import axiosClient from '@/lib/axios'
import { hasExpired } from '@/lib/token'
import { useAuthStore } from '@/stores/useAuthStore'
import { Link, router } from 'expo-router'
import { useEffect, useState } from 'react'
import { Text, useWindowDimensions, View } from 'react-native'

export default function Signup() {
  const [error, setError] = useState(null)
  const { token, user, hydrated } = useAuthStore()

  useEffect(() => {
    if (hydrated && user !== null && token !== null && !hasExpired(token)) {
      router.replace('/home')
    }
  }, [token, user, hydrated])

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSubmit = async () => {
    try {
      await axiosClient.post('/api/users/signup', { name, email, password })

      router.replace('/login')
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Pendaftaran gagal.')
    }
  }

  const { width } = useWindowDimensions()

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
            fontSize: 32,
            marginTop: -4,
            color: '#EF3240',
            userSelect: 'none'
          }}
        >
          Daftar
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
              autoComplete="name"
              autoCorrect={false}
              value={name}
              onChangeText={setName}
            ></Input>
            <Input
              placeholder="Alamat e-mail"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect={false}
              value={email}
              onChangeText={setEmail}
            ></Input>
            <Input
              placeholder="Password"
              secureTextEntry={true}
              autoComplete="password"
              textContentType="password"
              value={password}
              onChangeText={setPassword}
            ></Input>
          </View>
          <View
            style={{
              flexDirection: width > 500 ? 'row' : 'column-reverse',
              gap: width > 500 ? 0 : 8,
              alignItems: width > 500 ? 'center' : 'flex-end',
              marginTop: width > 500 ? 0 : 24,
              justifyContent: 'space-between'
            }}
          >
            <View
              style={{
                paddingRight: width > 500 ? 48 : 0,
                userSelect: 'none'
              }}
            >
              <View
                style={{
                  flexDirection: 'row'
                }}
              >
                <Text
                  style={{
                    fontFamily: 'PlayfairDisplay_400Regular',
                    fontSize: 16
                  }}
                >
                  Sudah punya akun?{' '}
                </Text>
                <Link
                  href="/login"
                  style={{
                    fontFamily: 'PlayfairDisplay_700Bold',
                    fontSize: 16,
                    color: '#EF3240',
                    cursor: 'pointer',
                    textDecorationLine: 'underline'
                  }}
                >
                  Masuk.
                </Link>
              </View>
            </View>
            <Button text="Daftar" onPress={onSubmit}></Button>
          </View>
        </View>
      </View>
      <Error style={{ marginTop: 32 }} message={error}></Error>
    </Body>
  )
}
