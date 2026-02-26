import express from 'express'
import { handleAddProjectResource, handleRemoveProjectResource, handleUpdateProjectResource } from '../controllers/ProjectResource.controller.js'

const router = express.Router()

router.post('/add', handleAddProjectResource)
// router.get('/all', handleGetProjects)
router.patch('/update/:resourceId', handleUpdateProjectResource)
router.delete('/delete/:resourceId', handleRemoveProjectResource)

export default router