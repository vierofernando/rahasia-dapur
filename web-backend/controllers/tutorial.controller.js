import Tutorial from '../models/Tutorial.js'
import User from '../models/User.js'

const IMAGE_REGEX = /(https?:)?\/\/?[^'"<>]+?\.(jpg|jpeg|gif|png)/

// GET /api/tutorials
export async function getAllTutorials(req, res, next) {
  try {
    let param = {}

    if (req.query.trending) {
      param.views = -1
    } else {
      param.createdAt = -1
    }

    res.json(
      await Tutorial.find({})
        .populate({
          path: 'owner',
          select: 'name -_id'
        })
        .sort(param)
        .limit(req.query.limit || Infinity)
    )
  } catch (error) {
    next(error)
  }
}

// GET /api/tutorials/:id
export async function getTutorial(req, res, next) {
  try {
    let tutorial = await Tutorial.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { returnDocument: 'after' }
    )

    if (!tutorial) {
      return res
        .status(404)
        .json({ error: `Tutorial dengan ID ${req.params.id} tidak tersedia` })
    }

    const user = await User.findById(tutorial.owner)

    tutorial = {
      _id: tutorial._id,
      name: tutorial.name,
      description: tutorial.description,
      media: tutorial.media,
      ingredients: tutorial.ingredients,
      steps: tutorial.steps,
      views: tutorial.views
    }

    if (user) {
      tutorial.owner = {
        name: user.name
      }
    } else {
      tutorial.owner = null
    }

    res.json(tutorial)
  } catch (error) {
    next(error)
  }
}

// POST /api/tutorials
export async function createTutorial(req, res, next) {
  try {
    const { name, description, media, ingredients, steps } = req.body

    if (
      typeof name !== 'string' ||
      !name.length ||
      !Array.isArray(ingredients) ||
      !ingredients.length ||
      !ingredients.every(
        ingredient => typeof ingredient === 'string' && ingredient.length
      ) ||
      !Array.isArray(steps) ||
      !steps.length ||
      !steps.every(step => typeof step === 'string' && step.length)
    ) {
      return res
        .status(400)
        .json({ error: "Field 'name', 'ingredients', dan 'steps' wajib diisi" })
    } else if (
      media &&
      (typeof media !== 'string' || !IMAGE_REGEX.test(media))
    ) {
      return res.status(400).json({
        error: "Field 'media' harus URL gambar yang valid"
      })
    }

    res.status(201).json(
      await Tutorial.create({
        name,
        description,
        media,
        ingredients,
        steps,
        views: 0,
        owner: req.user.sub
      })
    )
  } catch (error) {
    next(error)
  }
}
