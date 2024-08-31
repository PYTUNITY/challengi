import React, { useState } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./carousel.scss";
function Carousel() {
  let items = [
    "https://media.baamboozle.com/uploads/images/250928/1666697707_248580.webp",
    "https://wpmanageninja.com/wp-content/uploads/2018/11/Create-Quizzes-Easily-with-a-WordPress-Form-Plugin.jpg",
    "https://blog.brainbout.in/wp-content/uploads/2021/01/19629-2048x835.jpg",
    "https://d2lm6fxwu08ot6.cloudfront.net/img-thumbs/960w/0XRFUE80AZ.jpg",
    "https://d2lm6fxwu08ot6.cloudfront.net/img-thumbs/960w/2DQJJ9RLVD.jpg"
  ]
  let settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay:true,
  };

  return (
    <div className="carousel mt-8">
      <Slider {...settings}>
        {items.map((e,i)=>{
          return (
          <div className="carouselImg">
            <img src={e} />
          </div>
          )
        })}
        
        
      </Slider>
    </div>
  )
  
}
export default Carousel