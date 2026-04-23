import { db } from "../db.js"
import bcrypt from "bcrypt"

export const register=(req,res)=>{
    const q="SELECT * FROM users WHERE email=? OR username=?"
    db.query(q,[req.body.email,req.body.email],(err,data)=>{
        if(err) return res.json(err)
         if(data.length) return res.status(409).json("user already exist") 
            
        let salt=bcrypt.genSaltSync(10)        
    let hash=bcrypt.hashSync(req.body.password,salt)
    const q="INSERT INTO users(`username`,`email`,`password`) VALUES(?)"
    const values=[req.body.username, req.body.email,req.body.password,hash]
       db.query(q,[values],(err,data)=>{
        if(err) return res.json(err)
        return res.status(200).json("user has been created")    
       })     
    })


}
export const login=(req,res)=>{

   const q="SELECT * FROM users WHERE=?"
   db.query(q,[req.body.username],(err,data)=>{
    if(err) return res.json(err)
   if(data.length===0) return res.status(404).json("USER NOT FOUND")   
   const isPasswordCorrect=bcrypt.compareSync(req.body.password,data[0].password)

    const token=jwt.sign({id:data[0].id},"jwtkey")
   const {password,...other}=data[0]
      res.cookie("access_token",token,{
        httpOnly:true
      }).status(200).json(other)
   }) 
}

export const logout=(req,res)=>{}

