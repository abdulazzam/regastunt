import React from 'react'
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";

export default function ImageSlider() {
  const images = [
    {
      url: "/images/dash.png",
      title: "dashboard"
    },
    {
      url: "/images/aboutlin.png",
      title: "aboutlin"
    }
  ]
  console.log(Carousel)
  return (
    <div>
      <h1>CAROUSEL</h1>
      <Carousel>
        {
          images.map((image) => <img key={image.title} src={image.url} alt={image.title}/>)
        }
      </Carousel>
    </div>
  )
}
