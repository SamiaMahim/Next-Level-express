import { pool } from "../../db";
import { IUser } from "./user.interface";
import bcrypt from "bcryptjs";
const createUserIntoDB = async(payLoad: IUser) =>{
 // console.log(req.body);
  
  const {name, email, age, password, role} = payLoad;
  // console.log(password)
  const hashPassword = await bcrypt.hash(password, 10);
  // console.log(hashPassword); ami save krobo keno auto hobe
  const result = await pool.query(`
   INSERT INTO users (name, email, password, age, role)VALUES
   ($1, $2, $3, $4, COALESCE($5, 'user')) RETURNING *
    `, [name, email, hashPassword, age, role])

    
    // console.log(result);
    delete result.rows[0].password; // so that in response we don't get the password
    return result
}

const getAllUserFromDB = async() =>{
    const result = await pool.query(`
      SELECT * FROM users
      `)
    //   console.log(result);
    return result
}


const getUserFromDB = async(id:string) =>{
    
const result = await pool.query(`
        SELECT * FROM users WHERE id = $1`, [id],)
        // console.log(result)
        return result;
}

const updatedUserFromDB = async(payload: any, id: string) =>{
  
     const { name, password, age, is_Active } = payload;
      const result = await pool.query(
        `
        UPDATE users
        SET
        name = COALESCE($1, name),
        password= COALESCE($2, password),
        age = COALESCE($3, age),
        is_Active = COALESCE($4, is_Active),
        updated_at = NOW()
        WHERE id = $5 RETURNING *
        `,
        [name ?? null, password ?? null, age ?? null, is_Active ?? null, id],
      );
      return result;
}

const deleteUserFromDB = async(id: string) =>{

  
   const result = await pool. query(`
        DELETE FROM users WHERE id = $1        
        `, [id],)
    return result
}


export const userService = {
 createUserIntoDB,
 getAllUserFromDB,
 getUserFromDB,
 updatedUserFromDB,
 deleteUserFromDB
}