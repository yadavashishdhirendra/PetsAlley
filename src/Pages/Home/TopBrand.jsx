import React from 'react';
import '../../Pages/Home/Style/style.css';
import wiks from '../../Assets/Logo/wiks.png';
import drolls from '../../Assets/Logo/drolls.png';
import sheba from '../../Assets/Logo/sheba.png';
import signature from '../../Assets/Logo/signature.png';
import pack1 from '../../Assets/Logo/pack1.avif';
import pack2 from '../../Assets/Logo/pack2.avif';
import pack3 from '../../Assets/Logo/pack3.avif';
import pack4 from '../../Assets/Logo/pack4.webp';
import bg__img from '../../Assets/Logo/bg__img.png';
import Topheader from './Topheader';
import PopularProducts from './PopularProducts';



const TopBrand = () => {

    const colors = [
        "#9E2289", // 1st brand
        "#CC2121", // 2nd brand
        "linear-gradient(235.91deg, #CE8E5F 17.4%, #D9B89A 46.65%, #D1AE84 82.82%)", // 3rd brand
        "#595C0B", // 4th brand
    ];

    const images = [wiks, drolls, sheba, signature]
    const pack_img = [pack1, pack2, pack3, pack4]
    return (
        <div className='top_brand'>
            <Topheader title="Top Food Brand" />

            <div className="inner_brand">
                <div className="brand_logos_img">
                    {images.map((img, index) => (
                        <div key={index} className="brand_item" style={{ background: colors[index] }}  >
                            <div>
                                <div className='brand_logo_name'>
                                    <img src={img} alt={`brand-${index}`} />
                                </div>
                                <div className="pack_item">
                                    <img src={pack_img[index]} alt={`pack-${index}`} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <PopularProducts />
        </div>
    )
}

export default TopBrand