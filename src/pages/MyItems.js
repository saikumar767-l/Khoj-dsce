import React,{useState,useEffect} from "react";
import Sidebar from "../components/Sidebar";

import {
Box,
Typography,
Card,
CardContent,
Chip
} from "@mui/material";

import {
collection,
getDocs
} from "firebase/firestore";

import {
getAuth
} from "firebase/auth";

import { db } from "../firebase";


function MyItems(){

const [myLost,setMyLost]=useState([]);
const [myFound,setMyFound]=useState([]);

const auth=getAuth();
const user=auth.currentUser;


useEffect(()=>{

const loadData=async()=>{

if(!user) return;

const lostSnapshot=await getDocs(collection(db,"lostItems"));
const foundSnapshot=await getDocs(collection(db,"foundItems"));

let lostData=[];
let foundData=[];

lostSnapshot.forEach(doc=>{

if(doc.data().postedBy===user.email){

lostData.push(doc.data());

}

});

foundSnapshot.forEach(doc=>{

if(doc.data().postedBy===user.email){

foundData.push(doc.data());

}

});

setMyLost(lostData);
setMyFound(foundData);

};

loadData();

},[user]);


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

{/* LOST ITEMS */}

<Typography
variant="h4"
sx={{
color:"#ffffff",
fontWeight:"bold",
mb:2
}}
>

My Posted Lost Items

</Typography>


{myLost.length===0 ?

<Typography sx={{color:"#94a3b8"}}>

No lost items posted yet

</Typography>

:

myLost.map((item,index)=>(

<Card
key={index}
sx={{
mt:2,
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
color="error"
sx={{mt:1}}
/>

<Typography sx={{color:"#94a3b8"}}>

📍 {item.location}

</Typography>


{item.image && (

<img
src={item.image}
alt="lost"
style={{
width:"200px",
marginTop:"10px",
borderRadius:"10px"
}}
/>

)}

</CardContent>

</Card>

))}



{/* FOUND ITEMS */}

<Typography
variant="h4"
sx={{
color:"#ffffff",
fontWeight:"bold",
mt:5,
mb:2
}}
>

My Posted Found Items

</Typography>


{myFound.length===0 ?

<Typography sx={{color:"#94a3b8"}}>

No found items posted yet

</Typography>

:

myFound.map((item,index)=>(

<Card
key={index}
sx={{
mt:2,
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
width:"200px",
marginTop:"10px",
borderRadius:"10px"
}}
/>

)}

</CardContent>

</Card>

))

}

</Box>

</Box>

);

}

export default MyItems;