import { createBrowserRouter } from "react-router";
import Home from "../Layout/Home";
import Home2 from "../Page/Home2";
import CategoryNews from "../Page/CategoryNews";
import Login from "../Page/Login";
import Reg from "../Page/Reg";
import AuthLayout from "../Layout/AuthLayout";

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
        path: '/news',
        element: <h1>hello news</h1>
    },
    {
        path: '/*',
        element: <h1>error detected</h1>
    },
])

export default router;