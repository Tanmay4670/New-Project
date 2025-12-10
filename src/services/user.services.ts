import AdminModel from "../model/user.model";
import AdminInterface from "../interface/user.interface";
import Userrepo from "../repo/user.repo"
 
class AdminService {
 
    async createUser(data: AdminInterface) {
 
        const result = await AdminModel.create(data as any)
        return result
 
    };
    async userget() {
      const result = await Userrepo.userget();
      return result
  }

    // async userget() {
 
    //     const result = await AdminModel.findAll()
    //     return result
 
    // };
    async userAdminbyid(id: any) {
 
        const result = await AdminModel.findByPk(id) 
        return result
 
    };
    updateUser= async (id:string,data:any)=>{
       const result = await AdminModel.update(data,{where:{id}})
       return result
}}

 

  
export default new AdminService();
 