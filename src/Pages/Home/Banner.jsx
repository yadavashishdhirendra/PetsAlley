import React from 'react';
import '../../Pages/Home/Style/style.css';
import Banner_img from '../../Assets/banner.png'
import Header from '../../Components/Header/Header';
import TopBrand from './TopBrand';


const Banner = () => {
    return (
        <div className="header_container">
            <Header />
            <div className='banner_top'>
                <img src={Banner_img} alt="" />
            </div>
            <TopBrand />
        </div>
    )
}

export default Banner