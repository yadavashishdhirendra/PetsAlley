import React from 'react'
import google from '../../Assets/Group 92.png'


const Footer = () => {
    return (
        <div>
            <div className='brown_footer'>

                <div className="footer_category">
                    <div className="categor_sec">
                        <h4>SHOP</h4>
                        <ul>
                            <li>BANDRA </li>
                            <li>KHAR</li>
                            <li>GRAND ROAD</li>
                            <li>VAKOLA</li>
                            <li>BANDRA WEST</li>
                        </ul>
                    </div>

                    <div className="categor_sec">
                        <h4>QUICKS LINKS</h4>
                        <ul>
                            <li>ABOUT US </li>
                            <li>TERMS & CONDITIONS </li>
                            <li>SHIPPING & DELIVERY </li>
                            <li>PRIVACY & POLICY </li>
                            <li>LICENSE DETAILS</li>
                            <li>RETURN AND EXCHANGE POLICY</li>
                        </ul>
                    </div>
                    <div className="categor_sec">
                        <h4>CONTACT US</h4>
                        <ul>
                            <li>EMAIL</li>
                            <li>CALL </li>
                            <li>WHATSAPP </li>
                        </ul>
                    </div>

                </div>
                <hr />

                <div className='Experience'>
                    <h5>Experience Hand Shake App on Mobile Phone</h5>
                    <img src={google} alt="" />
                </div>

            </div>


        </div>
    )
}

export default Footer