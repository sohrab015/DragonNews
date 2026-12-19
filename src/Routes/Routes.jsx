import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
    {
        path: '/',
        element: <h1>hello manos</h1>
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