const express=require('express');
const cors=require('cors');
const Feedback=require('./schema');
let app=express();
app.use(express.json());
app.use(cors());
app.listen(7000,()=>{
    console.log("Server running on port 7000");
})
/*Feedback.insertMany([
   { username:"Ronald",note:"Excellent display"},
    { username:"Steve",note:"Amazing collection"},
     { username:"Mark",note:"Need more books on Sci-Fi"},
])
.then(()=>console.log("inserted"))
.catch(()=>console.log("error"));*/
app.post('/addfeedback',async(req,res)=>{
    const feed=req.body;
    try{
        const user=new Feedback(feed);
        await user.save();
        res.json({message:`Thanks ${feed.username} for the feedback!!!!`});
    }
    catch(error){
        res.json(error);
    }
})