import { FastifyRequest, FastifyReply } from "fastify";
import adminService from '../services/user.services'
import AdminInterface from "../interface/user.interface";
class UserController {

    async createUser(request: FastifyRequest, reply: FastifyReply) {

        try {
            const data = request.body as AdminInterface
            const result = await adminService.createUser(data);
            reply.send({
                status: 201, 
                message: "user created successfully",
                result
            })
        } catch (e: any) { 
            throw e
        }


    }
    
async usergetall(request: FastifyRequest, reply: FastifyReply) {

        try {
          
            const result = await adminService.userget() ;
            reply.send({
                status: 201, 
                message: "User get successfully",
                result
            })
        } catch (error: any) {
            throw error
        }


    }
    

    async getbyid(request: FastifyRequest, reply: FastifyReply) {

        try {
           const{id}=request.params as {id:any}
            const result = await adminService.userAdminbyid(id) ;
            reply.send({
                status: 201, 
                message: "user get by successfully",
                result
            })
        } catch (error: any) {
            throw error
        } 


    }


 
    updateUser = async (request: FastifyRequest, reply: FastifyReply) => {
        try {
            let {id}= request.params as {id:string}
            let data = request.body as any
            const user = await adminService.updateUser(id,data)
            reply.send({
                statu: 201,
                message: "User update Successfully",
                data: user
            })
        } catch (error) {
           throw error
            }
        }
    };
    



export default new UserController();
