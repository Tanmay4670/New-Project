import { FastifyInstance } from "fastify";
import StudentController from "../Controller/student.Controller"


async function StudentRoute(app: FastifyInstance) {

    app.post('/Student-create' ,  StudentController.createStudent);

    app.get ('/Student-get', StudentController.Studentgetall);

    app.get('/Studentgetby/:id', StudentController. Studentbyid);
 
    app.put('/UserStudent/:id',StudentController. updateStudent)

}

export default StudentRoute   