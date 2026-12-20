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
                loader: () => fetch('/news.json')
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
        loader: () => fetch("/news.json")
    },
    {
        path: '/*',
        element: <main className="flex min-h-screen items-center justify-center px-6 text-center">
            <div>
                <p className="text-7xl font-bold text-secondary">404</p>
                <h1 className="mt-3 text-2xl font-bold">Page not found</h1>
                <a href="/" className="btn btn-primary mt-6 text-white">Back to home</a>
            </div>
        </main>
    },
])

export default router;