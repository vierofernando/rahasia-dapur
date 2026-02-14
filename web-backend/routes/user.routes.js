import { Router } from 'express'

import {
  getUser,
  getMe,
  signup,
  login,
  authenticateUser,
  updateUser,
  deleteUser
} from '../controllers/user.controller.js'

const router = Router()

router.get('/me', authenticateUser, getMe)
router.get('/:id', authenticateUser, getUser)
router.post('/signup', signup)
router.post('/login', login)
router.put('/', authenticateUser, updateUser)
router.delete('/', authenticateUser, deleteUser)

export default router
