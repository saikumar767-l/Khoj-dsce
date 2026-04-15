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


function Map(){

const [locationCounts,setLocationCounts]=useState({});


useEffect(()=>{

const loadLocations=async()=>{

const lostSnapshot=await getDocs(collection(db,"lostItems"));
const foundSnapshot=await getDocs(collection(db,"foundItems"));

let locationMap={};


lostSnapshot.forEach(doc=>{

let loc=doc.data().location;

if(loc){

locationMap[loc]=(locationMap[loc]||0)+1;

}

});


foundSnapshot.forEach(doc=>{

let loc=doc.data().location;

if(loc){

locationMap[loc]=(locationMap[loc]||0)+1;

}

});


setLocationCounts(locationMap);

};


loadLocations();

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

DSCE Campus Map

</Typography>


<Box
sx={{
mt:2,
borderRadius:4,
overflow:"hidden",
boxShadow:5
}}
>

<iframe
title="DSCE Map"
src="https://maps.google.com/maps?q=Dayananda%20Sagar%20College%20of%20Engineering&t=&z=17&ie=UTF8&iwloc=&output=embed"
width="100%"
height="420"
/>

</Box>


<Typography
variant="h5"
sx={{mt:4,color:"#fff"}}
>

Active Locations

</Typography>


<Grid container spacing={3} sx={{mt:2}}>

{Object.entries(locationCounts).map(([location,count])=>(

<Grid item xs={6} md={3} key={location}>

<Card
sx={{
background:"#1e293b",
borderRadius:4,
boxShadow:5
}}
>

<CardContent>

<Typography sx={{color:"#fff"}}>

📍 {location}

</Typography>


<Chip
label={`${count} items`}
color="primary"
sx={{mt:1}}
/>

</CardContent>

</Card>

</Grid>

))}

</Grid>

</Box>

</Box>

);

}

export default Map;