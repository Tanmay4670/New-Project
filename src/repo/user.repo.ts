import { DataType, QueryTypes } from "sequelize";
import sequelize from "../DB/connection";

class userrepo{
 
 async userget(){


  let query = `SELECT * FROM users WHERE user_name = "Tanmay Navale"`;
  let result = await sequelize.query(query,{
    replacements:[],
    type:QueryTypes.SELECT
  })
  return result
}
 }
 


export default new userrepo();