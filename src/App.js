import { BrowserRouter,Routes,Route } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import ProductList from "./pages/ProductList";
import ViewProduct from "./pages/ViewProduct";

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Register/>} />

<Route path="/login" element={<Login/>} />

<Route path="/products" element={<ProductList/>} />

<Route path="/product/:id" element={<ViewProduct/>} />

</Routes>

</BrowserRouter>

);

}

export default App;