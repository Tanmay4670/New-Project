import { DataTypes, Model } from "sequelize";
import sequelize from '../DB/connection';

class User extends Model {}

User.init({
    id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
    },
    user_name: DataTypes.STRING,
    user_email: DataTypes.STRING,
    user_phone: DataTypes.STRING,
    user_password: DataTypes.STRING,
    role: {
        type: DataTypes.STRING,
        defaultValue: "USER"
    },
    created_on: {
        type: DataTypes.BIGINT,
        defaultValue: () => Date.now()
    },
    updated_on: {
        type: DataTypes.BIGINT,
        defaultValue: () => Date.now()
    }
},
{
    sequelize,
    tableName: "users",
    modelName: "User",
    timestamps: false
});


export default User;
