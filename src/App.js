import Register from "./components/Register";
import { BrowserRouter, Routes, Route } from  "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from "./components/Login";
import Home from "./components/Home";
import Mark from "./components/Mark";
function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element = {<Login></Login>}/>
      <Route path="/register" element = {<Register></Register>}/>
      <Route path="/home" element={<Home></Home>}/>
      <Route path="/AddMark" element={<Mark></Mark>}/>
      </Routes>
      </BrowserRouter>
      
  );
}

export default App;
