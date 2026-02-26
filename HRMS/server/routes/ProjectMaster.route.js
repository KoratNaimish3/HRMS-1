import express from 'express'
import { handleAddProject, handleDeleteProject, handleGetProjects, handleUpdateProject } from '../controllers/ProjectMaster.controller.js'

const router = express.Router()

router.post('/add', handleAddProject)
router.get('/all', handleGetProjects)
router.patch('/update/:ID', handleUpdateProject)
router.delete('/delete/:ID', handleDeleteProject)

export default router