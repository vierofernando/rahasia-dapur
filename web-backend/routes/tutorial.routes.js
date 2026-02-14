import { Router } from 'express'

import {
  getAllTutorials,
  getTutorial,
  createTutorial
} from '../controllers/tutorial.controller.js'
import { authenticateUser } from '../controllers/user.controller.js'

const router = Router()

router.get('/', authenticateUser, getAllTutorials)
router.get('/:id', authenticateUser, getTutorial)
router.post('/', authenticateUser, createTutorial)

export default router
