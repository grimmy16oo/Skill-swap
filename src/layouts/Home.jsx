import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Outlet } from 'react-router'
import Hero from '../components/Hero'
import PopularSkill from '../components/PopularSkill'
import TopRated from '../components/TopRated'

function Home() {
  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <PopularSkill></PopularSkill>
      <TopRated></TopRated>
      <main>
        <Outlet></Outlet>
      </main>
      <Footer></Footer>
    </>
  )
}

export default Home