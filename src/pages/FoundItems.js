import React,{useState,useEffect} from "react";
import Sidebar from "../components/Sidebar";

import {
Box,
Typography,
Grid,
Card,
CardContent,
Chip
} from "@mui/material";

import {
collection,
getDocs
} from "firebase/firestore";

import { db } from "../firebase";


function FoundItems(){

const [foundItems,setFoundItems]=useState([]);

useEffect(()=>{

const loadFoundItems=async()=>{

const snapshot=await getDocs(collection(db,"foundItems"));

let data=[];

snapshot.forEach(doc=>{

data.push(doc.data());

});

setFoundItems(data);

};

loadFoundItems();

},[]);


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
variant="h4"
sx={{color:"#fff",fontWeight:"bold"}}
>

Found Items

</Typography>


<Grid container spacing={3} sx={{mt:2}}>

{foundItems.map((item,index)=>(

<Grid item xs={12} sm={6} md={4} key={index}>

<Card
sx={{
background:"#1e293b",
borderRadius:4,
boxShadow:5
}}
>

<CardContent>

<Typography variant="h6" sx={{color:"#fff"}}>

{item.itemName}

</Typography>


<Chip
label={item.status}
color="success"
sx={{mt:1}}
/>


<Typography sx={{color:"#94a3b8"}}>

📍 {item.location}

</Typography>


{item.image && (

<img
src={item.image}
alt="found"
style={{
width:"100%",
marginTop:"10px",
borderRadius:"10px"
}}
/>

)}

</CardContent>

</Card>

</Grid>

))}

</Grid>

</Box>

</Box>

);

}

export default FoundItems;