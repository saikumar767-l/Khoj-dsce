import React,{useState} from "react";
import { useNavigate } from "react-router-dom";

import {
Box,
Typography,
TextField,
Button,
Paper
} from "@mui/material";

import {
getAuth,
signInWithEmailAndPassword,
createUserWithEmailAndPassword
} from "firebase/auth";


function Login(){

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const navigate=useNavigate();
const auth=getAuth();


const loginUser=async()=>{

try{

await signInWithEmailAndPassword(auth,email,password);

navigate("/home");

}catch{

alert("Login failed. Check credentials.");

}

};


const signupUser=async()=>{

if(!email.endsWith("@dsce.edu.in")){

alert("Use DSCE Email Only");

return;

}

try{

await createUserWithEmailAndPassword(auth,email,password);

navigate("/home");

}catch{

alert("Signup failed");

}

};


return(

<Box
sx={{
height:"100vh",
display:"flex",
justifyContent:"center",
alignItems:"center",

backgroundImage:"url('/bg.jpg')",
backgroundSize:"cover",
backgroundPosition:"center",

animation:"bgMove 12s infinite alternate ease-in-out"
}}
>


{/* DARK OVERLAY */}

<Box
sx={{
position:"absolute",
top:0,
left:0,
width:"100%",
height:"100%",
background:"linear-gradient(135deg, rgba(2,6,23,0.85), rgba(15,23,42,0.95))"
}}
/>


{/* LOGIN CARD */}

<Paper
elevation={10}
sx={{
position:"relative",
zIndex:2,
padding:5,
width:420,
borderRadius:"20px",

background:"rgba(30,41,59,0.65)",
backdropFilter:"blur(18px)",

color:"white"
}}
>


<Typography
variant="h4"
sx={{
fontWeight:"bold",
mb:3,
textAlign:"center"
}}
>

📍 Khoj DSCE

</Typography>


<TextField
label="DSCE Email"
fullWidth
sx={{
mb:2,

input:{color:"white"},
label:{color:"#aaa"},

"& .MuiOutlinedInput-root":{

"& fieldset":{

borderColor:"#475569"

}

}
}}
onChange={(e)=>setEmail(e.target.value)}
/>


<TextField
label="Password"
type="password"
fullWidth
sx={{
mb:3,

input:{color:"white"},
label:{color:"#aaa"},

"& .MuiOutlinedInput-root":{

"& fieldset":{

borderColor:"#475569"

}

}
}}
onChange={(e)=>setPassword(e.target.value)}
/>


<Button
variant="contained"
fullWidth
sx={{
mb:2,
background:"#2563eb",
fontWeight:"bold",
fontSize:"16px"
}}
onClick={loginUser}
>

Login

</Button>


<Button
variant="outlined"
fullWidth
sx={{
color:"white",
borderColor:"#94a3b8"
}}
onClick={signupUser}
>

Sign Up

</Button>


</Paper>


{/* BACKGROUND MOTION EFFECT */}

<style>

{`

@keyframes bgMove {

0% {

background-position:center;

}

100% {

background-position:top right;

}

}

`}

</style>


</Box>

);

}

export default Login;