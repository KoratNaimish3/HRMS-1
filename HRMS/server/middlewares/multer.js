import multer from "multer"
import path from 'path'

//emp
const empStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "upload/employees")
    },
    
    filename: (req, file, cb) => {
        const uniqueName =
            Date.now() +
            "-" +
            Math.round(Math.random() * 1e9) +
            path.extname(file.originalname)

        cb(null, uniqueName)
    }
})

//leave
const leaveStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "upload/Leaves")
    },
    
    filename: (req, file, cb) => {
        const uniqueName =
            Date.now() +
            "-" +
            Math.round(Math.random() * 1e9) +
            path.extname(file.originalname)

        cb(null, uniqueName)
    }
})

export const empUpload = multer({storage:empStorage})
export const leaveUpload = multer({storage:leaveStorage})
