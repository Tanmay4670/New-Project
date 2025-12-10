import { FastifyRequest, FastifyReply } from "fastify";
import adminService from '../services/student.services'
import StudentInterface from "../interface/student.interface";
class StudentController {

    async createStudent(request: FastifyRequest, reply: FastifyReply) {

        try {
            const data = request.body as StudentInterface
            const result = await adminService.createStudent(data);
            reply.send({
                status: 201, 
                message: "Student created successfully",
                result
            })
        } catch (e: any) { 
            throw e
        }


    }
    
async Studentgetall(request: FastifyRequest, reply: FastifyReply) {

        try {
          
            const result = await adminService.Studentget() ;
            reply.send({
                status: 201, 
                message: "Student get successfully",
                result
            })
        } catch (error: any) {
            throw error
        }


    }
    

    async Studentbyid(request: FastifyRequest, reply: FastifyReply) {

        try {
           const{id}=request.params as {id:any}
            const result = await adminService.Studentbyid(id) ;
            reply.send({
                status: 201, 
                message: "Student get by successfully",
                result
            })
        } catch (error: any) {
            throw error
        } 


    }


 
    updateStudent = async (request: FastifyRequest, reply: FastifyReply) => {
        try {
            let {id}= request.params as {id:string}
            let data = request.body as any
            const user = await adminService. updateStudent(id,data)
            reply.send({
                statu: 201,
                message: "Student update Successfully",
                data: user
            })
        } catch (error) {
           throw error
            }
        }
    };
    



export default new StudentController();
