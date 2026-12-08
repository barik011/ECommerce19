import { Component } from "react";
import App from "../App";
import Home from "../pages/Home";
import { createBrowserRouter } from "react-router-dom";
import { Aboutus } from "../pages/Aboutus";
import { PageNotFount } from "../pages/PageNotFount";
import Contact from "../pages/Contact";
import Shop from "../pages/Shop";

const router = createBrowserRouter([
    {
        path:'/',
        element:<App />,
        children:[
            {
                index:true,
                Component:Home
            },
            {
                path:'about-us',
                element:<Aboutus />
            },
            {
                path:'contact-us',
                element:<Contact />
            },
            {
                path:'shop',
                element:<Shop />
            },
            {
                path:'*',
                element:<PageNotFount />
            }
        ]
    }
]);
export default router;