import React from 'react'
import Topheader from './Topheader'
import Slider from "react-slick";
import wiks from '../../Assets/Logo/wiks.png';
import '../../Pages/Home/Style/style.css';
import drolls from '../../Assets/Logo/drolls.png';
import sheba from '../../Assets/Logo/sheba.png';
import signature from '../../Assets/Logo/signature.png';
import travel from '../../Assets/Logo/travel 1.png';
import bag from '../../Assets/Logo/bag.png';
import cake from '../../Assets/Logo/cake.png';



const Brands = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        responsive: [
            {
                breakpoint: 1200, // <= 1200px
                settings: {
                    slidesToShow: 4,
                    dot: true,
                    nav: false
                },
            },
            {
                breakpoint: 992, // <= 992px
                settings: {
                    slidesToShow: 2,
                    dot: false,
                    nav: false
                },
            },
            {
                breakpoint: 576, // <= 576px
                settings: {
                    slidesToShow: 1,
                    dot: false,
                    nav: false
                },
            },
        ],
    };


    const travel_bg = [
        {
            src: travel, title: "Travel kits", para: "Elevate your dog's adventures with our travel kits, designed for comfort and convenience. Explore together with ease"
        },
        {
            src: bag, title: "Birthday kits", para: "Celebrate your pet's special day in style! Our birthday kits for pets bring the paw-ty to life with fun and festivities."
        },
        {
            src: cake, title: "Puppy kits", para: "Give your new puppy a warm welcome! Our puppy kits provide everything you need for a joyful and smooth start to your journey together."
        }
    ]


    return (
        <div className='brand_container'>
            <Topheader title="Shop By Brands" />

            {/* Brand logos slider */}
            <div className='imag_slider'>
                <Slider {...settings}>
                    {[wiks, drolls, sheba, signature, wiks, drolls, sheba, signature].map((img, index) => (
                        <div key={index} className="brand_logo_slide">
                            <img src={img} alt={`brand-${index}`} />
                        </div>
                    ))}
                </Slider>
            </div>

            {/* Travel / Kits section */}
         <div className="inner_travel">
               <div className='travel'>
                {travel_bg.map((item, index) => (
                    <div key={index} className="travel_item">
                        <img src={item.src} alt={item.title} className="travel_img" />
                        <h4>{item.title}</h4>
                        <p>{item.para}</p>
                    </div>
                ))}
            </div>
         </div>
        </div>
    )
}

export default Brands