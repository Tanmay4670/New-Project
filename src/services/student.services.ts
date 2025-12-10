import  studentModel from "../model/student.model";
import StudentInterface from "../interface/student.interface";
 
class StudentService {
 
    async createStudent(data: StudentInterface) {
 
        const result = await  studentModel.create({ ...data })
        return result
 
    };

    async Studentget() {
 
        const result = await studentModel.findAll()
       
        return result
 
    };
    async Studentbyid(id: any) {
 
        const result = await studentModel.findByPk(id)
        return result
 
    };
    updateStudent= async (id:string,data:any)=>{
       const result = await studentModel.update(data,{where:{id}})
       return result
}}

 

  
export default new StudentService();
 