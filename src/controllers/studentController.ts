
import {Request, Response} from 'express';
import { StudentService } from '../services/StudentService';
import { CreateStudentRequest } from '../models/requests/CreateStudentRequest';
import { UpdateStudentRequest } from '../models/requests/UpdateStudentRequest';



export class StudentContoller {
    constructor ( private service : StudentService){}

    async getAllStudents (req : Request, res : Response) {
        try {
            
            const students = await this.service.findAllStudents();

            res.render('index', {
                students
            })

        } catch (error : any) {
            console.log(error.message)
            res.status(500).json({
                success : false,
                message : error.message || 'Something went wrong...'
            })
        }
    }

    async createStudent(req: Request, res : Response) {
        try {
            
            const student : CreateStudentRequest = req.body

            await this.service.createStudent(student)

            return res.status(200).json({
                success : true,
                message : 'Student addedd successfully'
            })

        } catch (error : any) {

            console.log(error.message)

            return res.status(400).json({
                success : false,
                message : error.message || 'Something went wrong...'
            })
        }
    }

    async getById (req : Request, res : Response) {
        try {
            
            const id = Number(req.params.id)

            const student = await this.service.findById(id)

            if(!student){
                return res.status(404).json({
                    success : false,
                    message : 'Student not found..'
                })
            }

            return res.status(200).json({
                student,
                success : true,
            })

        } catch (error : any) {
            return res.status(500).json({
                success : false,
                message : error.message
            })
        }
    }

    async updateStudent (req : Request, res : Response) {
        try {
            
            const id = Number(req.params.id)

            const student : UpdateStudentRequest = req.body

            await this.service.updateStudent(id, student)
            
            return res.status(200).json({
                success : true,
                message : 'Student updated successfully'
            })

        } catch (error : any) {
            console.log(error.message)
            
            return res.status(400).json({
                success : false,
                message : error.message || 'Something went wrong...'})
        }
    }

    async deleteStudent (req : Request, res : Response) {
        try {
            
            const id = Number(req.params.id)

            await this.service.deleteStudent(id)

            return res.status(200).json({
                success : true,
                message : 'Student deleted successfully'
            })

        } catch (error : any) {
            console.error(error)

            return res.status(500).json({
                success : false,
                message : error.message || 'Something went wrong...'})
        }
    }
    
    showAddStudent( req : Request, res : Response) : void {
        try {
            
            res.render ('add-student');
    
        } catch (error : any) {
    
            console.log(error)
    
            res.status(500).json({
                success : false,
                message : 'Failed to load add student...'
            })
    
        }
    }

    async showEditStudent(req : Request, res : Response) {
        try {
            
            const id = Number(req.params.id)

            const student = await this.service.findById(id)

            if(!student){
                return res.status(404).send('Student not found')
            }

            res.render('edit-student', {student})

        } catch (error : any) {
            
            console.log(error)
            res.status(500).json({
                success : false,
                message : error.message || 'Failed to fetch edit Student'
            })
        }
    }
}

