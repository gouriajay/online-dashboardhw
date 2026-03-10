import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";

function Login(){

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const dispatch = useDispatch();
const navigate = useNavigate();

const handleLogin = async () => {

const res = await axios.post(
"https://worksheet-product.mashupstack.com/login",
{
email:email,
password:password
}
);

dispatch(loginSuccess({
email:email,
token:res.data.token
}));

navigate("/products");

};

return(

<div>

<h2>Login</h2>

<input
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button onClick={handleLogin}>
Login
</button>

</div>

);
}

export default Login;