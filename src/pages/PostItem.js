import React,{useState} from "react";

import Sidebar from "../components/Sidebar";

import {
Box,
Grid,
Card,
CardContent,
Typography,
TextField,
Button,
MenuItem
} from "@mui/material";

import {
collection,
addDoc
} from "firebase/firestore";

import { db } from "../firebase";

import { getAuth } from "firebase/auth";


function PostItem(){

const auth = getAuth();
const user = auth.currentUser;


/* CAMPUS LOCATIONS */

const locations=[

"Library",
"CSE Department",
"ISE Department",
"AI-ML Department",
"Admin Block",
"Canteen",
"Parking",
"Hostel",
"Auditorium"

];


/* LOST ITEM STATES */

const[lostItemName,setLostItemName]=useState("");
const[lostPerson,setLostPerson]=useState("");
const[lostContact,setLostContact]=useState("");
const[lostLocation,setLostLocation]=useState("");
const[lostDescription,setLostDescription]=useState("");
const[lostDate,setLostDate]=useState("");
const[lostImage,setLostImage]=useState(null);


/* FOUND ITEM STATES */

const[foundItemName,setFoundItemName]=useState("");
const[foundPerson,setFoundPerson]=useState("");
const[foundContact,setFoundContact]=useState("");
const[foundLocation,setFoundLocation]=useState("");
const[foundDescription,setFoundDescription]=useState("");
const[foundDate,setFoundDate]=useState("");
const[foundImage,setFoundImage]=useState(null);


/* IMAGE CONVERTER */

const convertToBase64=(file)=>{

return new Promise((resolve)=>{

const reader=new FileReader();

reader.readAsDataURL(file);

reader.onload=()=>resolve(reader.result);

});

};


/* POST LOST ITEM */

const postLostItem=async()=>{

let imageBase64=null;

if(lostImage){

imageBase64=await convertToBase64(lostImage);

}

await addDoc(collection(db,"lostItems"),{

itemName:lostItemName,
lostPerson,
contact:lostContact,
location:lostLocation,
description:lostDescription,
dateLost:lostDate,
image:imageBase64,
status:"Lost",
postedBy:user.email,
datePosted:new Date().toLocaleDateString()

});

alert("Lost item posted successfully");

};


/* POST FOUND ITEM */

const postFoundItem=async()=>{

let imageBase64=null;

if(foundImage){

imageBase64=await convertToBase64(foundImage);

}

await addDoc(collection(db,"foundItems"),{

itemName:foundItemName,
foundPerson,
contact:foundContact,
location:foundLocation,
description:foundDescription,
dateFound:foundDate,
image:imageBase64,
status:"Found",
postedBy:user.email,
datePosted:new Date().toLocaleDateString()

});

alert("Found item posted successfully");

};


return(

<Box sx={{display:"flex"}}>

<Sidebar/>


<Box
sx={{
flexGrow: 1,
p: 4,
backgroundColor: "#0f172a",
minHeight: "100vh"
}}
>
<Grid container spacing={4}>



{/* LOST ITEM FORM */}

<Grid item xs={12} md={6}>

<Card sx={{borderRadius:4,boxShadow:4}}>

<CardContent>

<Typography variant="h5">

Report Lost Item

</Typography>


<TextField
label="Item Name"
fullWidth
sx={{mt:2}}
onChange={(e)=>setLostItemName(e.target.value)}
/>


<TextField
label="Your Name"
fullWidth
sx={{mt:2}}
onChange={(e)=>setLostPerson(e.target.value)}
/>


<TextField
label="Contact"
fullWidth
sx={{mt:2}}
onChange={(e)=>setLostContact(e.target.value)}
/>


<TextField
type="date"
fullWidth
sx={{mt:2}}
onChange={(e)=>setLostDate(e.target.value)}
/>


<TextField
select
label="Location"
fullWidth
sx={{mt:2}}
onChange={(e)=>setLostLocation(e.target.value)}
>

{locations.map(loc=>(

<MenuItem key={loc} value={loc}>

{loc}

</MenuItem>

))}

</TextField>


<TextField
label="Description"
multiline
rows={3}
fullWidth
sx={{mt:2}}
onChange={(e)=>setLostDescription(e.target.value)}
/>


<input
type="file"
style={{marginTop:"10px"}}
onChange={(e)=>setLostImage(e.target.files[0])}
/>


<Button
variant="contained"
fullWidth
sx={{mt:2}}
onClick={postLostItem}
>

Submit Lost Item

</Button>

</CardContent>

</Card>

</Grid>



{/* FOUND ITEM FORM */}

<Grid item xs={12} md={6}>

<Card sx={{borderRadius:4,boxShadow:4}}>

<CardContent>

<Typography variant="h5">

Report Found Item

</Typography>


<TextField
label="Item Name"
fullWidth
sx={{mt:2}}
onChange={(e)=>setFoundItemName(e.target.value)}
/>


<TextField
label="Your Name"
fullWidth
sx={{mt:2}}
onChange={(e)=>setFoundPerson(e.target.value)}
/>


<TextField
label="Contact"
fullWidth
sx={{mt:2}}
onChange={(e)=>setFoundContact(e.target.value)}
/>


<TextField
type="date"
fullWidth
sx={{mt:2}}
onChange={(e)=>setFoundDate(e.target.value)}
/>


<TextField
select
label="Location"
fullWidth
sx={{mt:2}}
onChange={(e)=>setFoundLocation(e.target.value)}
>

{locations.map(loc=>(

<MenuItem key={loc} value={loc}>

{loc}

</MenuItem>

))}

</TextField>


<TextField
label="Description"
multiline
rows={3}
fullWidth
sx={{mt:2}}
onChange={(e)=>setFoundDescription(e.target.value)}
/>


<input
type="file"
style={{marginTop:"10px"}}
onChange={(e)=>setFoundImage(e.target.files[0])}
/>


<Button
variant="contained"
fullWidth
sx={{mt:2}}
onClick={postFoundItem}
>

Submit Found Item

</Button>

</CardContent>

</Card>

</Grid>


</Grid>

</Box>

</Box>

);

}

export default PostItem;