import { createBrowserRouter } from "react-router";
import Home from "../layouts/Home";
import Profile from "../layouts/Profile";
import Login from "../layouts/Login";
import Register from "../layouts/Register";
import PopularDetails from "../components/PopularDetails";
import Privateroute from "./Privateroute";

const router = createBrowserRouter([
    {
        path:'/',
        element: <Home></Home>,
    },
    {
        path:'/profile',
        element:<Profile></Profile>
    },
    {
        path:'/login',
        element:<Login></Login>
    },
    {
        path:'/register',
        element:<Register></Register>
    },
    {
        path:'/details/:id',
        element:<Privateroute>
            <PopularDetails></PopularDetails>
        </Privateroute>,
        loader:() => fetch('/skills.json')
    }
])

export default router