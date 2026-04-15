import React from "react";
import Sidebar from "../components/Sidebar";

import {
Box,
Typography,
Card,
CardContent
} from "@mui/material";

function Home(){

return(

<Box sx={{display:"flex"}}>

<Sidebar/>

<Box
sx={{
flexGrow:1,
p:4,
backgroundColor:"#0f172a",
minHeight:"100vh"
}}
>

<Typography
variant="h3"
sx={{
color:"#fff",
fontWeight:"bold"
}}
>

Welcome to Khoj DSCE

</Typography>


<Typography
sx={{
mt:1,
color:"#94a3b8"
}}
>

Smart Lost & Found Detection System Active

</Typography>


<Card
sx={{
mt:4,
background:"#1e293b",
borderRadius:4,
boxShadow:5
}}
>

<CardContent>

<Typography
variant="h5"
sx={{color:"#fff"}}
>

Possible Matches Detected

</Typography>

<Typography sx={{color:"#94a3b8"}}>

No matches found yet

</Typography>

</CardContent>

</Card>

</Box>

</Box>

);

}

export default Home;