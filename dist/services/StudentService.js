"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentService = void 0;
class StudentService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    findAllStudents() {
        return this.repository.findAllStudents();
    }
    findById(id) {
        return this.repository.findById(id);
    }
    async createStudent(student) {
        const { name, email, place, batch } = student;
        this.validateStudent(name, email, place, batch);
        const existEmail = await this.repository.findByEmail(email);
        if (existEmail) {
            throw new Error('Email is already exist...');
        }
        return this.repository.createStudent(student);
    }
    async updateStudent(id, student) {
        const existingStudent = await this.repository.findById(id);
        if (!existingStudent) {
            throw new Error('Student not found...');
        }
        const { name, email, place, batch } = student;
        this.validateStudent(name, email, place, batch);
        const existEmail = await this.repository.findByEmail(email);
        if (existEmail && existEmail.id !== id) {
            throw new Error('Email is exists...');
        }
        await this.repository.updateStudent(id, student);
    }
    async deleteStudent(id) {
        const student = await this.repository.findById(id);
        if (!student)
            throw new Error('Student not found...');
        await this.repository.deleteStudent(id);
    }
    validateStudent(name, email, place, batch) {
        if (!name || name.trim().length < 2) {
            throw new Error("Name is invalid...");
        }
        if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
            throw new Error('Email is invalid...');
        }
        if (!place || place.trim().length < 2) {
            throw new Error('Place is invalid...');
        }
        if (!batch || batch.trim().length < 2) {
            throw new Error('Batch is invalid...');
        }
    }
}
exports.StudentService = StudentService;
