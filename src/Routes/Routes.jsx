import { createBrowserRouter } from "react-router";
import Home from "../Layout/Home";
import Home2 from "../Page/Home2";
import CategoryNews from "../Page/CategoryNews";
import Login from "../Page/Login";
import Reg from "../Page/Reg";
import AuthLayout from "../Layout/AuthLayout";
import NewsDetails from "../Page/NewsDetails";
import PrivateRoute from "../Provider/PrivateRoute";

const router = createBrowserRouter([
    {
        path: '/',
        element: <Home></Home>,
        children: [
            {
                path: '',
                Component: Home2
            },
            {
                path: '/category/:id',
                Component: CategoryNews,
                loader: () => fetch('../../public/news.json')
            },
        ]
    },
    {
        path: '/auth',
        Component: AuthLayout ,
        children: [
            {
                path: "/auth/login",
                Component: Login
            },
            {
                path: '/auth/reg',
                Component: Reg
            }
        ]
    },
    {
        path: '/news-details/:id',
        element: <PrivateRoute><NewsDetails></NewsDetails></PrivateRoute> ,
        loader: () => fetch("../../public/news.json")
    },
    {
        path: '/*',
        element: <h1>error detected</h1>
    },
])

export default router;