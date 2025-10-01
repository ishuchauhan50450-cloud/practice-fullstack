import React from 'react';
//import slick slider and css files 
//npm install react-slick slick-carousel
//slick slider ka use slider banane k liye kiya jata hai
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import img1 from './tt.jpg';

function SliderCart(){
    const settings ={
        dots: true,
        arrow: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        sliderToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        //responsive breakpoints for
        //different screen sizes(mobile,tablet,desktop)
        breakpoints:[
            {
            breakpoint: 1024,
            settings: {
                 slidesToShow: 3,
               sliderToScroll: 3,
                 initialSlide: true,
                 dots: true
            }
        },
          {
            breakpoint: 600,
            settings: {
                 slidesToShow: 2,
               sliderToScroll: 2,
                 initialSlide: 2
            }
        },
         ]
    }
    return(
        <div>
            <div className='container mt-5'>
            <Slider {...settings}>
                {/* first images */}
                <div>
                    <img src={img1} alt='slider1'className='img-fluid rounded'/>
                </div>
                 {/* second images */}
                <div>
                    <img src={img1} alt='slider1'className='img-fluid rounded'/>
                </div>
                 {/* third images */}
                <div>
                    <img src={img1} alt='slider1'className='img-fluid rounded'/>
                </div>

                </Slider>
                </div>
        </div>
    )
}
export default SliderCart;