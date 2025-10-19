import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Rootlayout from "../layout/Rootlayout";
import { Children, Component } from "react";
import Collection from "../pages/Collection";
import About from "../pages/About";
import Contact from "../pages/Contact";
import ProductDeatiles from "../pages/ProductDeatiles";
import Cart from "../pages/Cart";
import Checkout from "../commponets/Checkout";
import Orders from "../pages/Orders";
import Login from "../authentication/Login";
import Register from "../authentication/Register";

 export const router = createBrowserRouter([
    {
        path :'/',
        Component : Rootlayout,
       children :[
        {
            index :true ,
            Component :Home
        },
        {
            path :'/collection' ,
            Component :Collection
        },
        {
            path :'/about',
            Component : About

        },
        {
            path :'/contact',
            Component :Contact
        },
         {
            path :'/cart',
            Component :Cart
        },
        {
            path :'/login',
            Component :Login
        },
        {
            path :'/register',
            Component :Register
        },
         {
            path :'/checkout',
            Component :Checkout
        },
        {
            path :'/order',
            Component :Orders
        },




        {
            path :'/product/:productId',
            Component :ProductDeatiles
        }

       ]
    }
 ])
