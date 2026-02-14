import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import dns from 'node:dns'

import mongoose from 'mongoose'
import express from 'express'
import morgan from 'morgan'
import cors from 'cors'

import { config } from './config.js'

import tutorialRoutes from './routes/tutorial.routes.js'
import userRoutes from './routes/user.routes.js'

import { notFound, errorHandler } from './middlewares/error.middleware.js'

dns.setServers(['1.1.1.1'])

const BUILD_DIR = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  'web-frontend',
  'build'
)

const app = express()

app.use(
  cors({
    origin: [...new Set([config.reactAppApiUrl, config.reactAppFrontendUrl])]
  })
)

app.use(express.static(BUILD_DIR))
app.use(express.json())

app.use(morgan(':method :url :status :res[content-length] - :response-time ms'))

app.use('/api/tutorials', tutorialRoutes)
app.use('/api/users', userRoutes)
app.get('/*any', (_, res) => res.sendFile(join(BUILD_DIR, 'index.html')))

app.use(notFound)
app.use(errorHandler)

mongoose
  .connect(config.mongoUri)
  .then(() => console.log('Sukses terkoneksi ke database MongoDB'))
  .catch(error =>
    console.error('Tidak berhasil untuk koneksi ke database MongoDB:', error)
  )

app.listen(config.port, () =>
  console.log(`Server sedang jalan di alamat ${config.reactAppApiUrl}`)
)
