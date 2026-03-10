import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register(){

const [name,setname] = useState("");
const [email,setemail] = useState("");
const [password,setpassword] = useState("");

const navigate = useNavigate();

const handleRegister = () => {

axios.post(
"https://worksheet-product.mashupstack.com/register",
{
name:name,
email:email,
password:password
}
)
.then((response)=>{
console.log(response);
alert("Registration Successful");
navigate("/login");
})
.catch((error)=>{
console.log(error.response);
alert("Registration failed");
});

};

return(
<div>

<h2>Register</h2>

<input
placeholder="Name"
value={name}
onChange={(e)=>setname(e.target.value)}
/>

<input
placeholder="Email"
value={email}
onChange={(e)=>setemail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setpassword(e.target.value)}
/>

<button onClick={handleRegister}>
Register
</button>

</div>
);

}

export default Register;