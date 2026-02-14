import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

import { config } from '../config.js'

import User from '../models/User.js'
import Tutorial from '../models/Tutorial.js'

const IMAGE_REGEX = /(https?:)?\/\/?[^'"<>]+?\.(jpg|jpeg|gif|png)/

function signToken(user) {
  return jwt.sign(
    { sub: user._id, email: user.email, name: user.name },
    config.jwtSecret,
    { expiresIn: config.jwtExpires }
  )
}

async function getUserImplementation(id, res, next) {
  try {
    const user = await User.findById(id)

    if (!user) {
      return res
        .status(404)
        .json({ error: `Pengguna dengan ID ${id} tidak ada` })
    }

    const tutorials = await Tutorial.find({ owner: id })

    res.json({
      email: user.email,
      name: user.name,
      bio: user.bio,
      image: user.image,
      tutorials
    })
  } catch (error) {
    next(error)
  }
}

// GET /api/users/:id
export async function getUser(req, res, next) {
  return await getUserImplementation(req.params.id, res, next)
}

// GET /api/users/me
export async function getMe(req, res, next) {
  return await getUserImplementation(req.user.sub, res, next)
}

// POST /api/users/signup
export async function signup(req, res, next) {
  try {
    const { email, name, password } = req.body

    if (
      typeof email !== 'string' ||
      !email.length ||
      !email.toLowerCase().endsWith('@gmail.com')
    ) {
      return res.status(400).json({
        error: "Field 'email' wajib diisi dan menggunakan alamat gmail"
      })
    } else if (
      typeof name !== 'string' ||
      !name.length ||
      typeof password !== 'string' ||
      !password.length
    ) {
      return res
        .status(400)
        .json({ error: "Field 'name' dan 'password' wajib diisi" })
    } else if (await User.findOne({ email })) {
      return res.status(409).json({
        error: `Pengguna dengan alamat e-mail ${email} sudah terdaftar`
      })
    }

    const user = await User.create({
      email,
      name,
      passwordHash: await bcrypt.hash(password, 10),
      bio: '',
      image: ''
    })

    res
      .status(201)
      .json({ message: 'OK', id: user._id, token: signToken(user) })
  } catch (error) {
    next(error)
  }
}

// POST /api/users/login
export async function login(req, res, next) {
  try {
    const { email, password } = req.body

    if (
      typeof email !== 'string' ||
      !email.length ||
      !email.toLowerCase().endsWith('@gmail.com')
    ) {
      return res.status(400).json({
        error: "Field 'email' wajib diisi dan menggunakan alamat gmail"
      })
    } else if (typeof password !== 'string' || !password.length) {
      return res.status(400).json({ error: "Field 'password' wajib diisi" })
    }

    const user = await User.findOne({ email })

    if (!user) {
      return res
        .status(404)
        .json({ error: `Pengguna dengan alamat e-mail ${email} tidak ada` })
    } else if (!(await bcrypt.compare(password, user.passwordHash))) {
      return res
        .status(401)
        .json({ error: 'Password yang diberikan tidak sesuai' })
    }

    res.json({
      token: signToken(user),
      user: {
        name: user.name,
        bio: user.bio,
        image: user.image
      }
    })
  } catch (error) {
    next(error)
  }
}

export function authenticateUser(req, res, next) {
  const authorization = req.headers.authorization || ''
  const token = authorization.startsWith('Bearer ')
    ? authorization.slice(7)
    : null

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  try {
    req.user = jwt.verify(token, config.jwtSecret)

    next()
  } catch {
    return res.status(401).json({ error: 'JWT token tidak valid' })
  }
}

// PUT /api/users
export async function updateUser(req, res, next) {
  try {
    let updateParameter = {}

    if (typeof req.body.name === 'string' && req.body.name.length) {
      updateParameter.name = req.body.name
    }

    if (typeof req.body.bio === 'string' && req.body.bio.length) {
      updateParameter.bio = req.body.bio
    }

    if (req.body.image?.length) {
      if (
        typeof req.body.image !== 'string' ||
        !IMAGE_REGEX.test(req.body.image)
      ) {
        return res
          .status(400)
          .json({ error: "Field 'image' harus URL gambar yang valid" })
      }

      updateParameter.image = req.body.image
    }

    if (!Object.keys(updateParameter).length) {
      return res
        .status(400)
        .json({ error: 'Parameter perubahan tidak diberikan' })
    }

    const user = await User.findByIdAndUpdate(req.user.sub, updateParameter, {
      returnDocument: 'after',
      runValidators: true
    })

    if (!user) {
      return res
        .status(404)
        .json({ error: `Pengguna dengan ID ${req.user.sub} tidak ada` })
    }

    res.json({
      message: 'OK'
    })
  } catch (error) {
    next(error)
  }
}

// DELETE /api/users
export async function deleteUser(req, res, next) {
  try {
    const result = await User.findByIdAndDelete(req.user.sub)

    if (!result) {
      return res
        .status(404)
        .json({ error: `Pengguna dengan ID ${req.user.sub} tidak ada` })
    }

    await Tutorial.deleteMany({ owner: req.user.sub })

    res.json({ message: 'Pengguna dihapus' })
  } catch (error) {
    next(error)
  }
}
