import { createBrowserRouter } from "react-router";
import Home from "../Layout/Home";

const router = createBrowserRouter([
    {
        path: '/',
        element: <Home></Home>
    },
    {
        path: '/auth',
        element: <h1>hello auth</h1>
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