import { DataTypes, Model } from "sequelize";
import sequelize from '../DB/connection'

class Admin extends Model {}

Admin.init({
    id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
    },
    adminname: {
        type: DataTypes.STRING,
        allowNull: false
    },
    },
{
   timestamps: false,
    sequelize,
    tableName: 'admins'
});
export default Admin;
