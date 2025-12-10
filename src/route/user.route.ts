import { FastifyInstance } from "fastify";
import adminController from "../Controller/user.Controller"


async function UserRoute(app: FastifyInstance) {

    app.post('/User-ceate' ,  adminController.createUser);

    app.get ('/user-get', adminController.usergetall);

    app.get('/Usergetby/:id', adminController.getbyid);
 
    app.put('/Userupdate/:id',adminController.updateUser)

}

export default UserRoute   