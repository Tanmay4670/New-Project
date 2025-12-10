

import './src/model/user.model';
import './src/model/admin.model';
import Fastify from 'fastify'

import orderRoute from "./src/route/user.route";
import sequelize from './src/DB/connection';
import StudentRoute from "./src/route/student.route";
import AdminRoute from "./src/route/admin.route"
import BulkRoute from "./src/route/bulk.route"
import dotenv from 'dotenv'
dotenv.config();
const app = async () => {
    const app = Fastify({ logger: true })
    await sequelize.authenticate();
    console.log("✅ Database Connected Successfully");
 
    await sequelize.sync({ alter: true });
 
    const PORT: any = process.env.PORT || 3000;
 
  
    app.register(orderRoute);
    app.register(StudentRoute);
    app.register(AdminRoute);
    app.register(BulkRoute);
 
    app.listen({ port: PORT }, () => {
        console.log(`🚀 Server is running on port ${PORT}`);
    })
}
app()