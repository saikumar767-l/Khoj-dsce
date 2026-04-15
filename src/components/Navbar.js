import React from "react";
import {
AppBar,
Toolbar,
Typography,
Button,
Box
} from "@mui/material";

import { useNavigate } from "react-router-dom";

function Navbar(){

const navigate = useNavigate();

return(

<AppBar
position="sticky"
sx={{
background:"linear-gradient(90deg,#0d47a1,#1976d2,#42a5f5)",
boxShadow:"0px 4px 20px rgba(0,0,0,0.2)"
}}
>

<Toolbar>

<Typography
variant="h6"
sx={{
flexGrow:1,
cursor:"pointer",
fontWeight:"bold",
letterSpacing:"1px"
}}
onClick={()=>navigate("/home")}
>

📍 Khoj DSCE

</Typography>


<Box>

<Button
color="inherit"
onClick={()=>navigate("/lost-items")}
sx={{fontWeight:"bold"}}
>
Lost Items
</Button>


<Button
color="inherit"
onClick={()=>navigate("/found-items")}
sx={{fontWeight:"bold"}}
>
Found Items
</Button>


<Button
color="inherit"
onClick={()=>navigate("/post-item")}
sx={{fontWeight:"bold"}}
>
Post Item
</Button>


<Button
color="inherit"
onClick={()=>navigate("/my-items")}
sx={{fontWeight:"bold"}}
>
My Items
</Button>


<Button
color="inherit"
onClick={()=>navigate("/map")}
sx={{fontWeight:"bold"}}
>
Campus Map
</Button>

</Box>

</Toolbar>

</AppBar>

);

}

export default Navbar;