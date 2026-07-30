
import { pool } from "../config/db";
import { IStudentRepository } from "./IStudentRepository";
import { CreateStudentRequest } from "../models/requests/CreateStudentRequest";
import { UpdateStudentRequest } from "../models/requests/UpdateStudentRequest";
import { StudentResponse } from "../models/responses/StudentResponse";

import { ResultSetHeader } from "mysql2";
import { RowDataPacket } from "mysql2";

export class StudentRepository
implements IStudentRepository{
    
    async createStudent(student: CreateStudentRequest): Promise<number> {
        try {
            const [result] = await pool.execute<ResultSetHeader>(
                `INSERT INTO students
                (name, email, place, batch)
                values (?, ?, ?, ?)`,
                [
                    student.name,
                    student.email,
                    student.place,
                    student.batch
                ]
            );

            return result.insertId;
        } catch (error) {
            console.error(error)
            throw error;
            
        }
    }

    async findAllStudents(): Promise<StudentResponse[]> {
        try {
            const [result] = await pool.execute<RowDataPacket[]>(
                `SELECT id, name, email, place, batch FROM STUDENTS`
            )

            return result as StudentResponse[];
        } catch (error) {
            console.error(error)
            throw error;
        }
    }

    async findById(id: number): Promise<StudentResponse | null> {
        try {
            
            const [result] = await pool.execute<RowDataPacket[]>(
                `SELECT id, name, email, place, batch from students
                where id = ?`,
                [id]
            )

            if(result.length < 1) return null
            return result[0] as StudentResponse
        } catch (error) {
            console.error(error)
            throw error
        }
    }

    async findByEmail(email: string): Promise<StudentResponse | null> {
        try {
            const [result] = await pool.execute<RowDataPacket[]>(
                `SELECT id, name, email, place, batch FROM students
                 where email = ?`,
                [email]
            )

            if(result.length === 0) return null
            return result[0] as StudentResponse

        } catch (error) {
            console.log(error)
            throw error
        }
    }

    async updateStudent(id: number, student: UpdateStudentRequest): Promise<void> {
        try {
            
            const [result] = await pool.execute<ResultSetHeader>(
                `UPDATE students
                set 
                    name = ?,
                    email = ?,
                    place = ?,
                    batch = ?
                where 
                    id = ?`,
                [
                    student.name,
                    student.email,
                    student.place,
                    student.batch,
                    id
                ]
            )

            if(result.affectedRows === 0) throw new Error('Student not found')

        } catch (error) {
            console.error(error)
            throw error
        }
    }

    async deleteStudent(id: number): Promise<void> {
        try {
            const [result] = await pool.execute<ResultSetHeader> (
                `DELETE FROM students
                where id = ?`,
                [id]
            )

            if(result.affectedRows === 0) throw new Error ('Student not found')
        } catch (error) {
            console.error(error)
            throw error
        }
    }

}