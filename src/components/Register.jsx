import { useState } from 'react';
import img from './img/s.jpg'
import axios from 'axios';
import { Link,  useNavigate } from 'react-router-dom';
function Register(){
    const [reg,setreg] = useState("");
    const [name,setname] = useState("");
    const [password,setpassword] = useState("");
    const [year,setyear] = useState("");
    const [clg,setclg] = useState("");
    const navigate= useNavigate();
const registerhandling=async()=>{
    if(!reg||!name||!password||!year||!clg){
       return alert('please fill all the field')
    }
    const register={
        reg,name,password,year,clg
    }

    try {
        const response = await axios.post("http://localhost:8080/student/register",register);
        console.log(response.data);
        if(response.data){
            alert("Register Successful");
            navigate("/")
        }
    } catch (error) {
        alert('backend is not connected')
        navigate("/register")
        
    }
    

}

    return(
        <div className="row">
            <div className="col-6">
                <img src={img} alt="" width="1750px" height="1150px"/>
            </div>
            <div className="col-6" style={{width:"350px",marginTop:"170px"}}>
                <div className="form-group bordered shadow border border-primary p-3 rounded "style={{backgroundColor:"white"}}>
    <h4 className="text-center text-muted mt-2">Student Register </h4>
    <input value={reg} onChange={(e)=>setreg(e.target.value)} type="number" className="form-control mt-2"placeholder="Enter your Reg no"required/>
    <input value={name} onChange={(e)=>setname(e.target.value)}type="text" className="form-control mt-2" placeholder="Enter your name"required/>
    <input value={password} onChange={(e)=>setpassword(e.target.value)}type="password" className="form-control mt-2" placeholder="Enter your Password" required/>
    <input value={year} onChange={(e)=>setyear(e.target.value)}type="number" className="form-control mt-2" placeholder="Enter your year"required/>
    <input value={clg} onChange={(e)=>setclg(e.target.value)}type="text" className="form-control mt-2" placeholder="Enter your college name"required/>
    <button  className="btn btn-primary w-100 "onClick={registerhandling}>Register</button>
    <p className="mt-2 fs-6 text-muted "style={{marginLeft:"20px"}}>Do you have an account?
               <Link to="/" className="btn ms-2 btn-outline-primary">Login</Link></p>
                </div>
            </div>
        </div>
        
    )
}
export default Register;

