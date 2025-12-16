import img from './img/s.jpg'
import { Link } from 'react-router-dom';
import { useEffect,useState } from 'react';
import axios from 'axios';
function Home(){
    const[display,setdisplay] = useState([]);
    const[regname,setregname] = useState("");
    const regs= sessionStorage.getItem('reg');
    useEffect(
        ()=>{
            const reg = regs;
            if(reg){
                Displayapi(reg);
             } else{
                alert("Data not found")
                }
            
        },[regs]
    )
      const Displayapi=async(reg)=>{
        try{
            const response = await axios.get(`http://localhost:8080/Display/${reg} ` )
            console.log(response.data);
            setdisplay(response.data);
            setregname(response.data[0]);
        }catch (error){
            alert("backend is not connected")
        }
      }
    
    return(
        <div className="row">
        <div className="col-5">
             <img src={img} alt="" width="1700px" height="1150px"/>
        </div>
        <div style ={{backgroundColor:""}} className="col-5">
            <p className="text-white h6 " style={{marginTop:"100px",color:"white"}}>
  RegNo: <span className='text-white'>{regname?.reg || "NA"}</span>
</p>
<p className="text-white h6 " style={{color:"white"}}>
  Name: <span className='text-success'>{regname?.name ||"N/A"}</span>
</p>

            <table className='table table-primary table-bordered border border-danger' style={{marginTop:"50px",color:"white"}}>
                 <thead>
                    <tr>
                        <th>Subject Code</th>
                        <th>Subject Name</th>
                        <th>Mark</th>
                        <th>Grade</th>
                        <th>Result</th>
                    </tr>
                 </thead>
                 <tbody>
                    {
                        display.map((display,index)=>(
                            <tr key={index}>
                                <td>{display.subjectCode}</td>
                                <td>{display.subjectName}</td>
                                <td>{display.mark}</td>
                                <td>{display.grade}</td>
                                <td>{display.result}</td>
                            </tr>
                        ))
                    }

                    </tbody>   
            </table>
        </div>
        <div className="col-1">
            <Link style={{marginTop:"30px"}} to="/" className='btn btn-danger'>Logout</Link>
        </div>
        <div className="col-1">
        <Link style={{marginTop:"30px"}} to="/AddMark" className='btn btn-primary'>Add</Link>
        </div>
        </div>
      
    )
}
export default Home;