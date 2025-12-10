
import bulkModel from "../model/bulk.model"

 
class StudentService {
 
    async createStudent(data:any) {
 
         for(const item of data){
        const user = await bulkModel.findOne({where:{name:item.name}});
        if (user) {
            throw new Error("User already exists");
        }
    }
        const result = await bulkModel.bulkCreate(data)
        return result
 
    };

  
}

 

  
export default new StudentService();

