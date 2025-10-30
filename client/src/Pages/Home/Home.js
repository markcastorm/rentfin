import React from 'react'
import Navbar from '../../Components/Navbar'
import Hero from './Components/Hero'
import Intro from './Components/Intro'
import Explore from './Components/Explore'
import ExploreGallery from './Components/ExploreGallery'
import Properties from './Components/Properties'
import Project from './Components/Project'
import Footer from '../../Components/Footer'
import Locate from './Components/LocateLeaflet'
import LocateLeaflet from './Components/LocateLeaflet'



function Home() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Intro/>
      <Explore/>
      <ExploreGallery/>
      <Properties/>
      <Project/>
      <LocateLeaflet/>
      <Footer/>

    
      
      
    </div>
  )
}

export default Home
