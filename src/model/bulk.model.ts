// src/model/student.model.ts
import { DataTypes, Model } from "sequelize";
import sequelize  from "../DB/connection";

class bulk extends Model {}

bulk.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue:DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    age: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  },
  {
    timestamps:false,
    sequelize,
    tableName: "students"
  }
);

export default bulk;
