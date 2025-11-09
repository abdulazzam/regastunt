"use client"
import { MainLayouts } from "@/app/_components/layouts"
import { MainHeader } from "@/app/_components/organisms"
import Dashboard from "./(pages)/dashboard/page"
import { useEffect } from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css';

const LandingPage = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
    })
  }, [])
  return (
    <MainLayouts header={<MainHeader />}>
      <Dashboard/>
    </MainLayouts>
  )
}

export default LandingPage