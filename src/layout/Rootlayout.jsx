import React from 'react';
import Navbar from '../commponets/Navbar';
import { Outlet } from 'react-router-dom';
import Footer from '../commponets/Footer';

const Rootlayout = () => {
    return (
        <div>
            <div className='sticky top-0 z-50 backdrop-blur-md bg-opacity-30 shadow-lg'>
                 <Navbar  ></Navbar>
            </div>
           
            <div className=''>
                 <Outlet ></Outlet>
            </div>
           
            <Footer></Footer>
        </div>
    );
};

export default Rootlayout;