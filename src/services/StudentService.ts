import { CreateStudentRequest } from "../models/requests/CreateStudentRequest";
import { UpdateStudentRequest } from "../models/requests/UpdateStudentRequest";
import { StudentResponse } from "../models/responses/StudentResponse";
import { IStudentRepository } from "../repositories/IStudentRepository";
import { StudentRepository } from "../repositories/StudentRepository";

export class StudentService {
    constructor(private repository: IStudentRepository) {
    }

    findAllStudents () : Promise<StudentResponse[]> {
        return this.repository.findAllStudents();
    }

    findById(id : number) : Promise<StudentResponse | null> {
        return this.repository.findById(id);
    }

    async createStudent(student : CreateStudentRequest) : Promise<number> {

        const {name, email, place, batch} = student

        this.validateStudent(name, email, place, batch)
        
        const existEmail = await this.repository.findByEmail(email);

        if(existEmail){
            throw new Error('Email is already exist...')
        }
        
        return this.repository.createStudent(student);
    }

    async updateStudent(id : number, student : UpdateStudentRequest) : Promise<void>{
        
        const existingStudent = await this.repository.findById(id);
        
        if(!existingStudent){
            throw new Error('Student not found...')
        }
        
        const {name, email, place, batch} = student
        
        this.validateStudent(name, email, place, batch)

        const existEmail = await this.repository.findByEmail(email)

        if(existEmail && existEmail.id !== id){
            throw new Error('Email is exists...')
        }

        await this.repository.updateStudent(id, student);
    }

    async deleteStudent(id : number) : Promise<void> {

        const student = await this.repository.findById(id)

        if(!student) throw new Error('Student not found...')

        await this.repository.deleteStudent(id);
    }

    private validateStudent(
        name : string,
        email : string,
        place : string,
        batch : string
    ) : void {

        if(!name || name.trim().length < 2) {
            throw new Error ("Name is invalid...")
        }

        if(!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)){
            throw new Error('Email is invalid...')
        }

        if(!place || place.trim().length < 2) {
            throw new Error('Place is invalid...')
        }

        if(!batch || batch.trim().length < 2) {
            throw new Error('Batch is invalid...')
        }
    }
}

