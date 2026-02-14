import { jwtDecode } from 'jwt-decode'

export function hasExpired(token: string): boolean {
  try {
    const { exp } = jwtDecode(token)

    return !exp || exp < Date.now() / 1000
  } catch {
    return true
  }
}
