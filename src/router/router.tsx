import { createBrowserRouter } from "react-router-dom";
import Home from "../components/Home";
import About from "../components/About";
import Contact from "../components/Contact";
import Login from "../components/Login";
import Register from "../components/Register";
import NotFound from "../components/NotFound";
import Product from "../components/Product";
import Detail from "../components/Detail";

const router = createBrowserRouter([
    {path: "/", element: <Home/>},
    {path: "/about", element: <About/>},
    {path: "/contact", element: <Contact/>},
    {path: "/Login", element: <Login/>},
    {path: "/Register", element: <Register/>},
    {path: "*", element: <NotFound/>},
    {path: "/product", element: <Product/>},
    {path: "/detail", element: <Detail/>},
])

export default router
