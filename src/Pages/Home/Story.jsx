import React from 'react';
import '../../Pages/Home/Style/style.css';
import dogs from '../../Assets/Logo/dogs.png'

const Story = () => {
    return (
        <section className='beginnings'>
            <div className='story_container'>
             
                <div className="row">
                    <div className="col-md-8">
                       <h3>Our Story</h3>
                        <p>Pets Alley began with humble beginnings and a single store. It grew slowly and organically through the years, now we have 6 stores across Mumbai and a pan India presence with our website. Our aim has always been to provide the largest range of pet products at reasonable prices and make the shopping experience comfortable for pet parents.
                            We are a family run business that has built its online presence through the foundation of the brick and mortar stores. We hope to continue to serve the pet parent community with passion, drive and commitment. Read more to find out a bit more about our family!</p>
                    </div>
                    <div className="col-md-4">
                        <img src={dogs} alt="" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Story