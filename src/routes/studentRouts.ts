import { Router } from "express";

import { StudentContoller } from "../controllers/studentController";
import { StudentService } from "../services/StudentService";
import { StudentRepository } from "../repositories/StudentRepository";

const router = Router();

const repository = new StudentRepository();
const service = new StudentService(repository);
const controller = new StudentContoller(service);


router.get('/', controller.getAllStudents.bind(controller))

router.get('/students/add', controller.showAddStudent.bind(controller))

router.post('/students/add', controller.createStudent.bind(controller))

router.get('/students/:id', controller.getById.bind(controller))

router.get('/students/edit/:id', controller.showEditStudent.bind(controller))

router.post('/students/edit/:id', controller.updateStudent.bind(controller))

router.post('/students/delete/:id', controller.deleteStudent.bind(controller))



export default router;