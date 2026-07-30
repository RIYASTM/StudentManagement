"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentContoller = void 0;
class StudentContoller {
    service;
    constructor(service) {
        this.service = service;
    }
    async getAllStudents(req, res) {
        try {
            const students = await this.service.findAllStudents();
            res.render('index', {
                students
            });
        }
        catch (error) {
            console.log(error);
            res.status(500).json({
                success: false,
                message: error.message || 'Something went wrong...'
            });
        }
    }
    async createStudent(req, res) {
        try {
            const student = req.body;
            await this.service.createStudent(student);
            return res.status(200).json({
                success: true,
                message: 'Student addedd successfully'
            });
        }
        catch (error) {
            console.log(error.message);
            return res.status(400).json({
                success: false,
                message: error.message || 'Something went wrong...'
            });
        }
    }
    async getById(req, res) {
        try {
            const id = Number(req.params.id);
            const student = await this.service.findById(id);
            if (!student) {
                return res.status(404).json({
                    success: false,
                    message: 'Student not found..'
                });
            }
            return res.status(200).json({
                student,
                success: true,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async updateStudent(req, res) {
        try {
            const id = Number(req.params.id);
            const student = req.body;
            await this.service.updateStudent(id, student);
            return res.status(200).json({
                success: true,
                message: 'Student updated successfully'
            });
        }
        catch (error) {
            console.log(error);
            return res.status(400).json({
                success: false,
                message: error.message || 'Something went wrong...'
            });
        }
    }
    async deleteStudent(req, res) {
        try {
            const id = Number(req.params.id);
            await this.service.deleteStudent(id);
            return res.status(200).json({
                success: true,
                message: 'Student deleted successfully'
            });
        }
        catch (error) {
            console.error(error);
            return res.status(500).json({
                success: false,
                message: error.message || 'Something went wrong...'
            });
        }
    }
    showAddStudent(req, res) {
        try {
            res.render('add-student');
        }
        catch (error) {
            console.log(error);
            res.status(500).json({
                success: false,
                message: 'Failed to load add student...'
            });
        }
    }
    async showEditStudent(req, res) {
        try {
            const id = Number(req.params.id);
            const student = await this.service.findById(id);
            if (!student) {
                return res.status(404).send('Student not found');
            }
            res.render('edit-student', { student });
        }
        catch (error) {
            console.log(error);
            res.status(500).json({
                success: false,
                message: error.message || 'Failed to fetch edit Student'
            });
        }
    }
}
exports.StudentContoller = StudentContoller;
