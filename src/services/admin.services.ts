import AdminModel from "../model/admin.model";
import AdminInterface from "../interface/admin.interface";
 import users from "../model/user.model";
class AdminService {
 
    async createAdmin(data: AdminInterface) {
 
        const result = await AdminModel.create(data as any)
        return result
 
    };

    async adminget() {
 
        const result = await AdminModel.findAll( {include: [
          {
           model: users,
          as: "user", 
          attributes: ["id", "name"]
          }
        ]
      })
        return result
 
    };
    async getAdminbyid(id: any) {
 
        const result = await AdminModel.findByPk(id)
        return result
 
    };
    updateadmin= async (id:string,data:any)=>{
       const result = await AdminModel.update(data,{where:{id}})
       return result
}}

 

 
export default new AdminService();
 