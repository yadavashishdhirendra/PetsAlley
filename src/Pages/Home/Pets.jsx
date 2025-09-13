import React from 'react'
import '../../Pages/Home/Style/style.css';
import mobile from '../../Assets/Logo/mobile.png';
import google from '../../Assets/Logo/image 58.png';

import googles from '../../Assets/Logo/image 59.png';


const Pets = () => {
    return (
        <section className='online '>
            <div className='pet_allet'>
                <div className="row">
                    <div className="col-md-6">
                        <img className='mobile' src={mobile} alt="" />
                    </div>
                    <div className="col-md-6">
                        <h3>Pets Alley </h3>
                        <p>Make your shopping experience easier. Download the Sha Pets Alley app now. Available on the Appstore and Google Play.</p>

                        <div>
                            <img className='google me-4' src={google} alt="" />
                            <img className='google ' src={googles} alt="" />

                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Pets