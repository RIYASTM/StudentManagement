"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const studentController_1 = require("../controllers/studentController");
const StudentService_1 = require("../services/StudentService");
const StudentRepository_1 = require("../repositories/StudentRepository");
const router = (0, express_1.Router)();
const repository = new StudentRepository_1.StudentRepository();
const service = new StudentService_1.StudentService(repository);
const controller = new studentController_1.StudentContoller(service);
// router.get('/', (req, res) => {
//     controller.getAllStudents(req, res)
// })
// router.post('/createStudent', (req, res) => {
//     controller.createStudent(req, res)
// })
// router.get('/:id', (req, res) => {
//     controller.getById(req, res)
// })
// router.post('/updateStudent/:id', (req, res) => {
//     controller.updateStudent(req, res)
// })
// router.post('/deleteStudent/:id', (req, res) => {
//     controller.deleteStudent(req, res)
// })
router.get('/', controller.getAllStudents.bind(controller));
router.get('/students/add', controller.showAddStudent.bind(controller));
router.post('/students/add', controller.createStudent.bind(controller));
router.get('/students/:id', controller.getById.bind(controller));
router.get('/students/edit/:id', controller.showEditStudent.bind(controller));
router.post('/students/edit/:id', controller.updateStudent.bind(controller));
router.post('/students/delete/:id', controller.deleteStudent.bind(controller));
exports.default = router;
