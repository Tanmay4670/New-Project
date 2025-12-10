// src/Controller/student.Controller.ts
import { FastifyRequest, FastifyReply } from "fastify";
import studentService  from "../services/bulk.services";
import { IStudent } from "../interface/bulk.inferface";

class StudentController {
  async bulkCreate(
    request: FastifyRequest<{ Body: IStudent[] }>,
    reply: FastifyReply
  ) {
    try {
      const result = await studentService.createStudent(request.body);
      return reply.send({
        success: true,
        message: "Students added successfully",
        data: result
      });
    } catch (error) {
       const errorMessage = error instanceof Error ? error.message : String(error);
       console.error("Error:", errorMessage);

      reply.status(404).send({
            status: 404,
            message: "Student  already exists",
            error: errorMessage
        });
     } }
      };
    
  


export default new StudentController();
