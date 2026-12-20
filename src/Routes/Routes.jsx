import { createBrowserRouter } from "react-router";
import Home from "../Layout/Home";
import Home2 from "../Page/Home2";
import CategoryNews from "../Page/CategoryNews";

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