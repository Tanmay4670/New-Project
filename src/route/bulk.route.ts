
import { FastifyInstance } from "fastify";

import bulkController from "../Controller/bulk.controller";


async function UserRoute(app: FastifyInstance) {

    app.post('/bulk-ceate' ,  bulkController.bulkCreate);



}

export default UserRoute   