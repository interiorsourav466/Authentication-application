import mongoose from "mongoose";


const userSchema = mongoose.Schema(
{

first_name:{
type:String,
required:true
},


last_name:{
type:String
},


email:{
type:String,
unique:true,
required:true
},


dob:{
type:String
},


gender:{
type:String,
enum:["M","F","Other"]
},


role:{
type:String,
default:"user"
},


password:{
type:String,
required:true
},


otp:{
type:String
},


isVerified:{
type:Boolean,
default:false
}


},
{
timestamps:true
}
);


const User = mongoose.model("User",userSchema);

export default User;