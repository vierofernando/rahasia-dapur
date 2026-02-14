import { config } from '../config.js'

export async function notFound(req, res, _) {
  res.status(404).json({ error: `${req.originalUrl} tidak ada` })
}

export async function errorHandler(error, _, res, __) {
  console.error(error)

  const json = {
    error: error.message || 'Kesalahan server internal'
  }

  if (config.nodeEnv !== 'production') {
    json.stack = error.stack
  }

  res
    .status(
      error.code === 11000 ? 409 : res.statusCode >= 400 ? res.statusCode : 500
    )
    .json(json)
}
