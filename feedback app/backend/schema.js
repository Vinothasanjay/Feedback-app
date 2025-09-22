const mongoose=require('mongoose');
require('./db');
const FeedbackSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    note:{
        type:String,
        required:true
    }
})
module.exports=mongoose.model('Feedback',FeedbackSchema,'feedback');