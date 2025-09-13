import React from 'react'
import '../../Pages/Home/Style/style.css';
import Topheader from './Topheader';
import pack1 from '../../Assets/Logo/pack1.avif';
import pack2 from '../../Assets/Logo/pack2.avif';
import pack3 from '../../Assets/Logo/pack3.avif';
import pack4 from '../../Assets/Logo/pack3.avif';
import pack5 from '../../Assets/Logo/pack2.avif';
import imge_banner from '../../Assets/Group 40.png'
import Brands from './Brands';
import Story from './Story';
import Community from './Community';
import Footer from './Footer';
import Pets from './Pets';



const PopularProducts = () => {

    const images_pet = [
        { src: pack1, tag: "30%OFF", para: "Ocean Fish Adult atDry Food.", price: "₹389", discount: '₹200', },
        { src: pack2, tag: "30%OFF", para: "Ocean Fish Adult atDry Food.", price: "₹389", discount: '₹200', },
        { src: pack3, tag: "30%OFF", para: "Ocean Fish Adult atDry Food.", price: "₹389", discount: '₹200', },
        { src: pack4, tag: "30%OFF", para: "Ocean Fish Adult atDry Food.", price: "₹389", discount: '₹200', },
        { src: pack5, tag: "30%OFF", para: "Ocean Fish Adult atDry Food.", price: "₹389", discount: '₹200', },
        { src: pack1, tag: "30%OFF", para: "Ocean Fish Adult atDry Food.", price: "₹389", discount: '₹200', },
        { src: pack2, tag: "30%OFF", para: "Ocean Fish Adult atDry Food.", price: "₹389", discount: '₹200', },
        { src: pack3, tag: "30%OFF", para: "Ocean Fish Adult atDry Food.", price: "₹389", discount: '₹200', },
        { src: pack4, tag: "30%OFF", para: "Ocean Fish Adult atDry Food.", price: "₹389", discount: '₹200', },
        { src: pack5, tag: "30%OFF", para: "Ocean Fish Adult atDry Food.", price: "₹389", discount: '₹200', },
    ];

    return (
        <section>
            <div className='top_brand'>
                <Topheader title="Popular Products" />
                <div className='inner_brand_ele'>
                    <div className="pet-list">
                        {images_pet.map((pet, index) => (
                            <div key={index} className="pet-card">
                                <img src={pet.src} alt={pet.tag} className="pet-img" />
                                <span className="pet-tag">{pet.tag}</span>
                                <div className='selection_para'>
                                    <p className="pet-desc">{pet.para}</p>
                                    <i class="fa-regular fa-heart"></i>
                                </div>
                                <div className="pet-price">
                                    <span className="final-price">{pet.price}</span>
                                    <span className="discount">({pet.discount} OFF)</span>
                                </div>
                                <div className="add_cart">
                                    <button className='button-87'><i class="fa-solid fa-cart-shopping me-3"></i> <span>Add To Cart</span></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
            <div className="banner_container">
                <img src={imge_banner} alt="" />
            </div>

            <Brands />
            <Story />
            <Pets />
            <Community />
            <Footer/>
        </section>
    )
}

export default PopularProducts