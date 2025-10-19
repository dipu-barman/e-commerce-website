import React from 'react';
import Hero from '../commponets/Hero';
import BestProduct from '../commponets/BestProduct';
import BestSeller from '../commponets/BestSeller';
import Policy from '../commponets/Policy';
import Newsletter from '../commponets/Newsletter';
import FeaturedCategories from '../commponets/FeaturedCategories';
import Testimonials from '../commponets/Testimonials';
import PaymentMethods from '../commponets/PaymentMethods';
import FashionAboutSection from '../commponets/FashionAboutSection';
import CustomerCareSection from '../commponets/CustomerCareSection';
import AccordionSlider from '../commponets/AccordionSlider';
import InternationalCountries from '../commponets/InternationalCountries';
 

const Home = () => {
    return (
        <div className=''>
           <Hero></Hero>
           <AccordionSlider></AccordionSlider>
            <FeaturedCategories></FeaturedCategories>
           <BestProduct></BestProduct>
           <BestSeller></BestSeller>
          
           <Testimonials></Testimonials>
           <Policy></Policy>
           <Newsletter></Newsletter>
           
          <PaymentMethods></PaymentMethods>
          <InternationalCountries></InternationalCountries>
          <FashionAboutSection></FashionAboutSection>
          <CustomerCareSection></CustomerCareSection>
        </div>
    );
};

export default Home;