import axios from "axios";
import { useEffect } from "react";
import { useDispatch,useSelector } from "react-redux";
import { setProducts } from "../redux/productSlice";
import { Link } from "react-router-dom";

function ProductList(){

const dispatch = useDispatch();

const token = useSelector(state => state.auth.token);
const products = useSelector(state => state.product.products);

useEffect(()=>{

axios.get(
"https://worksheet-product.mashupstack.com/product",
{
headers:{
Authorization:`Bearer ${token}`
}
}
)
.then(res=>{
dispatch(setProducts(res.data));
})

},[]);

return(

<div>

<h2>Products</h2>

{products.map((p)=>(
<div key={p.id}>

<h3>{p.name}</h3>

<p>Price: {p.price}</p>

<Link to={`/product/${p.id}`}>
<button>View</button>
</Link>

</div>
))}

</div>

);

}

export default ProductList;