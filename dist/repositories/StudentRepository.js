"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentRepository = void 0;
const db_1 = require("../config/db");
class StudentRepository {
    async createStudent(student) {
        try {
            const [result] = await db_1.pool.execute(`INSERT INTO students
                (name, email, place, batch)
                values (?, ?, ?, ?)`, [
                student.name,
                student.email,
                student.place,
                student.batch
            ]);
            return result.insertId;
        }
        catch (error) {
            console.error(error);
            throw error;
        }
    }
    async findAllStudents() {
        try {
            const [result] = await db_1.pool.execute(`SELECT id, name, email, place, batch FROM STUDENTS`);
            return result;
        }
        catch (error) {
            console.error(error);
            throw error;
        }
    }
    async findById(id) {
        try {
            const [result] = await db_1.pool.execute(`SELECT id, name, email, place, batch from students
                where id = ?`, [id]);
            if (result.length < 1)
                return null;
            return result[0];
        }
        catch (error) {
            console.error(error);
            throw error;
        }
    }
    async findByEmail(email) {
        try {
            const [result] = await db_1.pool.execute(`SELECT id, name, email, place, batch FROM students
                 where email = ?`, [email]);
            if (result.length === 0)
                return null;
            return result[0];
        }
        catch (error) {
            console.log(error);
            throw error;
        }
    }
    async updateStudent(id, student) {
        try {
            const [result] = await db_1.pool.execute(`UPDATE students
                set 
                    name = ?,
                    email = ?,
                    place = ?,
                    batch = ?
                where 
                    id = ?`, [
                student.name,
                student.email,
                student.place,
                student.batch,
                id
            ]);
            if (result.affectedRows === 0)
                throw new Error('Student not found');
        }
        catch (error) {
            console.error(error);
            throw error;
        }
    }
    async deleteStudent(id) {
        try {
            const [result] = await db_1.pool.execute(`DELETE FROM students
                where id = ?`, [id]);
            if (result.affectedRows === 0)
                throw new Error('Student not found');
        }
        catch (error) {
            console.error(error);
            throw error;
        }
    }
}
exports.StudentRepository = StudentRepository;
