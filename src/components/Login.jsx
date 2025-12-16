import { Link,useNavigate } from 'react-router-dom';
import img from './img/s.jpg'
import axios from 'axios';
import { useState } from 'react';
function Login(){
     const [reg,setreg] = useState("");
     const [password,setpassword] = useState("");
     const navigate = useNavigate()
     const loginhandling=async()=>{
        if(!reg||!password){
            return alert('Please fill all the field');
        }
        const login={
            reg,password
        }
        try {
            const response =await axios.post("http://localhost:8080/student/login", login);


        console.log(response.data);
        if(response.data==="Login Successful"){
             sessionStorage.setItem("reg", reg);
            alert("login Successful")
            navigate("/home")
        }
        else{
            alert("login failed")
            navigate("/register")
        }
        }
        catch(error){
            alert('backend is not connected');
        }
     }
    return(
        <div className="row">
                    <div className="col-6">
                        <img src={img} alt="" width="1530px" height="1150px"/>
                    </div>
                    <div className="col-6" style={{width:"350px",marginTop:"170px"}}>
                        <div className="form-group bordered shadow border border-primary p-3 rounded "style={{backgroundColor:"white"}}>
            <h4 className="text-center mt-2">Student Login</h4>
            <input value={reg} onChange={(e)=>setreg(e.target.value)} type="number" className="form-control mt-2"placeholder="Enter your Reg no"required/>
            <input value={password} onChange={(e)=>setpassword(e.target.value)}type="password" className="form-control mt-2" placeholder="Enter your Password" required/>
            <button  className="btn btn-primary w-100 "onClick={loginhandling}>Login</button>
            <p className="mt-2 fs-6 text-muted"style={{marginLeft:"20px"}}>Do you don't have an account?
                       <Link to="/register" className="btn ms-2 btn-outline-primary">Register</Link></p>
                        </div>
                    </div>
                </div>

    )
}
export default Login;
