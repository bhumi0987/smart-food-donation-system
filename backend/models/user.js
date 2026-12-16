const mongoose=require('mongoose');
const bcrypt = require('bcrypt');
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        trim:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        trim:true,
        default:'donor'
    }
});

userSchema.pre('save', async function() {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 10);
    }
});
userSchema.methods.comparePassword = async function(password) {
    if (!password) {
        return false;
    }
    return bcrypt.compare(password, this.password);
}

const User=mongoose.model('User',userSchema);
module.exports=User;