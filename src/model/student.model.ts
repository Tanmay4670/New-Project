import { DataTypes, Model } from "sequelize";
import sequelize from '../DB/connection';

class Student extends Model {}

Student.init({

    id: {
        type: DataTypes.UUID,
        primaryKey: true,
        
        defaultValue: DataTypes.UUIDV4
    },

    student_name: {
        type: DataTypes.STRING,
        allowNull: false
    },

    student_email: {
        type: DataTypes.STRING, 
        allowNull: false
      
    },

    student_phone: {
        type: DataTypes.STRING,
        allowNull: false
    },

    student_address: {
        type: DataTypes.STRING,
        allowNull: false
    },

    student_password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    // created_on: {
    //     type: DataTypes.BIGINT,
    //     defaultValue: () => Date.now()
    // },

    // updated_on: {
    //     type: DataTypes.BIGINT,
    //     defaultValue: () => Date.now()
    // }

}, {
    sequelize,
    tableName: 'students',
    timestamps: false
});

export default Student;
