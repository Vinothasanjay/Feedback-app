import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

function App() {
  const[username,setUsername]=useState('');
  const[note ,setNote]=useState('');
  const handleSubmit=async(e)=>{
    e.preventDefault();
    if(!username || !note){
      alert("Enter values in fields");
    }
    try{
      const res=await axios.post("http://localhost:7000/addfeedback",{username,note});
      alert(res.data.message);
      setUsername('');
      setNote('');
    }
    catch(error){
      alert(error);
    }
  }
  return (
   <div>
    <h1>Feedback Form</h1>
    <form onSubmit={handleSubmit}>
      <label> Name</label><br></br>
      <input 
      type="text"
      value={username}
      placeholder="Name of the user"
      onChange={((e)=>setUsername(e.target.value))}
   />
   <br></br>
   <label> Feedback</label><br></br>
      <input 
      type="text"
      value={note}
      placeholder="Feeback"
      onChange={((e)=>setNote(e.target.value))}
   />
   <br></br>
   <br></br>
   <button type="submit" disabled={(!username || !note)} className="btn btn-primary">Submit</button>
    </form>
   </div>
  );
}

export default App;
