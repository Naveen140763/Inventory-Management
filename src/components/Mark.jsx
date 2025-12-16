import { useState } from 'react';
import img from './img/s.jpg'
import {Link,useNavigate} from 'react-router-dom';
import axios from 'axios';
function Mark(){
     const [reg,setreg] = useState("");
    const [name,setname] = useState("");
    const [subjectCode,setsubjectCode] = useState("");
    const [subjectName,setsubjectName] = useState("");
    const [mark,setmark] = useState("");
    const [grade,setgrade] = useState("");
    const [result,setresult] = useState("");
    const navigate= useNavigate();
const Markhandling=async()=>{
    if(!reg||!name||!subjectCode||!subjectCode||!mark||!grade||!result){
       return alert('please fill all the field')
    }
    const addmark={
        reg,name,subjectCode,subjectName,mark,grade,result
    }

    try {
        const response = await axios.post("http://localhost:8080/AddMark",addmark);
        console.log(response.data);
        if(response.data){
            alert("Data Entered");
            navigate("/home")
        }
    } catch (error) {
        alert('backend is not connected')
        navigate("/login")
        
      }
    }
    
    return(
             <div className="row">
            <div className="col-5" >
                <img src={img} alt="" width="1530px" height="1150px"/>
            </div>
            <div className="col-4" style={{width:"350px",marginTop:"170px"}}>
                <div className="form-group bordered shadow border border-primary p-3 rounded " style={{backgroundColor:"black"}}>
    <h4 className="text-center text-white mt-2">Mark Register </h4>
    <input value={reg} onChange={(e)=>setreg(e.target.value)} type="number" className="form-control mt-2"placeholder="Enter your Reg no"required/>
    <input value={name} onChange={(e)=>setname(e.target.value)}type="text" className="form-control mt-2" placeholder="Enter your name"required/>
    <input value={subjectCode} onChange={(e)=>setsubjectCode(e.target.value)}type="text" className="form-control mt-2" placeholder="Enter your SubjectCode" required/>
    <input value={subjectName} onChange={(e)=>setsubjectName(e.target.value)}type="text" className="form-control mt-2" placeholder="Enter your SubjectName"required/>
    <input value={mark} onChange={(e)=>setmark(e.target.value)}type="number" className="form-control mt-2" placeholder="Mark"required/>
    <input value={grade} onChange={(e)=>setgrade(e.target.value)}type="text" className="form-control mt-2" placeholder="Grade"required/>
    <input value={result} onChange={(e)=>setresult(e.target.value)}type="text" className="form-control mt-2" placeholder="Result"required/>
    <button  className="btn btn-primary w-100 "onClick={Markhandling}>Submit</button>
     <Link style={{marginTop:""}} to="/home" className='btn btn-danger'>Back</Link>
                </div>
            </div>
        </div>
    )
}
export default Mark;