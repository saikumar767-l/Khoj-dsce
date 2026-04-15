import React from "react";
import { useNavigate } from "react-router-dom";

import {
Box,
Typography,
Button
} from "@mui/material";

import {
getAuth,
signOut
} from "firebase/auth";


function Sidebar(){

const navigate = useNavigate();
const auth = getAuth();


const logoutUser = async () => {

await signOut(auth);

navigate("/");

};


return(

<Box
sx={{
width:"260px",
height:"100vh",
background:"#1e3a8a",
color:"white",
display:"flex",
flexDirection:"column",
justifyContent:"space-between",
p:3
}}
>


{/* TOP SECTION */}

<Box>

<Typography
variant="h5"
sx={{
fontWeight:"bold",
mb:4
}}
>

📍 Khoj DSCE

</Typography>


<Button
fullWidth
sx={{color:"white",justifyContent:"flex-start"}}
onClick={()=>navigate("/home")}
>

Dashboard

</Button>


<Button
fullWidth
sx={{color:"white",justifyContent:"flex-start"}}
onClick={()=>navigate("/lost")}
>

Lost Items

</Button>


<Button
fullWidth
sx={{color:"white",justifyContent:"flex-start"}}
onClick={()=>navigate("/found")}
>

Found Items

</Button>


<Button
fullWidth
sx={{color:"white",justifyContent:"flex-start"}}
onClick={()=>navigate("/post")}
>

Post Item

</Button>


<Button
fullWidth
sx={{color:"white",justifyContent:"flex-start"}}
onClick={()=>navigate("/myitems")}
>

My Items

</Button>


<Button
fullWidth
sx={{color:"white",justifyContent:"flex-start"}}
onClick={()=>navigate("/map")}
>

Campus Map

</Button>

</Box>


{/* LOGOUT BUTTON */}

<Button
variant="contained"
color="error"
onClick={logoutUser}
sx={{mt:2}}
>

Logout

</Button>


</Box>

);

}

export default Sidebar;