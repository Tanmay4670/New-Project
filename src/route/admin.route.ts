import { FastifyInstance } from "fastify";
import adminController from "../Controller/admin.controller"


async function adminRoute(app: FastifyInstance) {

    app.post('/admin-create' ,  adminController.createAdmin);

    app.get ('/admin-get', adminController.admingetall);

    app.get('/getby/:id', adminController.getbyid);

    app.put('/update/:id',adminController.updateUser)

}

export default adminRoute 