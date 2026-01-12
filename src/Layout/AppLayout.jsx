import React from 'react'
import { useLocation } from 'react-router-dom'
import Home from '../Pages/Home';
import { ScrollToTop } from './ScrollToTop';
import { ScrollButton } from './ScrollButton';

const AppLayout = () => {

    const location = useLocation();
  return (
    <section>
        <ScrollToTop/>
        {location.pathname === '/' && <Home/>}
        <ScrollButton/>
    </section>
  )
}

export default AppLayout