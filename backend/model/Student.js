import mongoose from "mongoose";

const studentSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true
    },
    department:{
        type:String,
        required:true,
    },
    age:{
        type:Number,
        min:18,
        max:50,
        required:true
    },
     imageUrl:{
     type:String,
     default:""
      },
     imagePublicId:{
      type:String,
      default:""
  },password: {
    type: String,
    required: true
},
role: {
    type: String,
    enum: ["student", "admin", "technician"],
    default: "student"
}
})
const Student=mongoose.model("Student",studentSchema);


export default Student ;