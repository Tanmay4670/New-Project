// import { FastifyRequest, FastifyReply } from "fastify";
// import adminService from '../services/admin.services'
// import AdminInterface from "../interface/admin.interface";
// class AdminController {

//     async createAdmin(request: FastifyRequest, reply: FastifyReply) {

//         try {
//             const data = request.body as AdminInterface
//             const result = await adminService.createAdmin(data);
//             reply.send({
//                 status: 201, 
//                 message: "Admin created successfully",
//                 result
//             })
//         } catch (e: any) {
//             throw e
//         }

//     }
//     }
//     export default new AdminController();
    import { FastifyRequest,FastifyReply } from "fastify";
    import AdminServices from "../services/admin.services";
    import AdminInterface from "../interface/admin.interface";

    class AdminController{
        async createAdmin(request:FastifyRequest,reply:FastifyReply){  
  try{

             const data=request.body as AdminInterface
             const result=await AdminServices.createAdmin(data)
             reply.send({
                status:200,
                massage:"qwertyd",
                result
             })
        }catch(e:any){
            throw e
        }
    }
    }
    export default new AdminController




































































































// async admingetall(request: FastifyRequest, reply: FastifyReply) {

//         try {
          
//             const result = await adminService.adminget() ;
//             reply.send({
//                 status: 201, 
//                 message: "Admin get successfully",
//                 result
//             })
//         } catch (error: any) {
//             throw error
//         }


//     }
    

//     async getbyid(request: FastifyRequest, reply: FastifyReply) {

//         try {
//            const{id}=request.params as {id:any}
//             const result = await adminService.getAdminbyid(id) ;
//             reply.send({
//                 status: 201, 
//                 message: "Admin get by successfully",
//                 result
//             })
//         } catch (error: any) {
//             throw error
//         } 


//     }



//     updateUser = async (request: FastifyRequest, reply: FastifyReply) => {
//         try {
//             let {id}= request.params as {id:string}
//             let data = request.body as any
//             const user = await adminService.updateadmin(id,data)
//             reply.send({
//                 statu: 201,
//                 message: "User update Successfully",
//                 data: user
//             })
//         } catch (error) {
//            throw error
//             }
//         }
//     };
    



