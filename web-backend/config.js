import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import dotenv from 'dotenv'

dotenv.config({
  path: join(dirname(fileURLToPath(import.meta.url)), '..', '.env')
})

if (!process.env.MONGODB_URI?.length) {
  console.error("error: environment variable 'MONGODB_URI' tidak ada")

  process.exit(1)
} else if (!process.env.JWT_SECRET?.length) {
  console.error("error: environment variable 'JWT_SECRET' tidak ada")

  process.exit(1)
}

const port = process.env.PORT || 8080

export const config = {
  mongoUri: process.env.MONGODB_URI,
  nodeEnv: process.env.NODE_ENV,
  jwtExpires: process.env.JWT_EXPIRES || '7d',
  jwtSecret: process.env.JWT_SECRET,
  port,
  reactAppApiUrl: process.env.REACT_APP_API_URL || `http://localhost:${port}`,
  reactAppFrontendUrl:
    process.env.REACT_APP_FRONTEND_URL || `http://localhost:${port}`
}
