import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../Pages/Home";
import CategoryNews from "../Pages/CategoryNews";

const router = createBrowserRouter(
    
    [
      
        {
               path:"/",
               element:<HomeLayout></HomeLayout>,
               children:[
                
                     {
                     path:"",
                     element:<Home></Home>

                     },
                     {

                       path:"/category/:id",
                     element: <CategoryNews></CategoryNews>,
                     loader: () => fetch("/news.json"),
                     }

               ],

        },

        {
               path:"/auth",
               element:<h1>Authentication page</h1>

        },
        {
               path:"/news",
               element:<h1>News page</h1>

        },

        {
               path:"/*",
               element:<h1>404 Not Found</h1>

        },



    ]);

    export default router