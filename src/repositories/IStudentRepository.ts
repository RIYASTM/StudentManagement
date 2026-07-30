
import { CreateStudentRequest } from "../models/requests/CreateStudentRequest";
import { UpdateStudentRequest } from "../models/requests/UpdateStudentRequest";
import { StudentResponse } from "../models/responses/StudentResponse";

export interface IStudentRepository {

    createStudent (student : CreateStudentRequest) : Promise<number>;

    findAllStudents() : Promise<StudentResponse[]>;

    findById( id : number) : Promise<StudentResponse | null>;

    findByEmail(email : string) : Promise<StudentResponse | null>;

    updateStudent ( id : number, student : UpdateStudentRequest ) : Promise<void>;

    deleteStudent ( id : number) : Promise<void>;

}