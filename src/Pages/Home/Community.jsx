import React from 'react';
import '../../Pages/Home/Style/style.css';
import groups from '../../Assets/Logo/groups.png'

const Community = () => {
    return (
        <section className='beginnings beak'>
            <div className='story_container'>

                <div className="row">
                    <div className="col-md-8">
                        <h3>Our Community</h3>
                        <p>Not all babies look the same; some have 2 feet, some have 4, and some even have a beak or a hard shell. We also know that parenting fur babies isn’t an easy task; we might face many concerns, anxieties or challenges, and having an outlet to rely upon at such a time goes a long way.
                            Over the years, ShakeHands has been fortunate to know many pets and pet parents in Mumbai and across the country. ShakeHands has created a pet community for parents who love their babies and are interested in devoting their time, energy and attention to their pets. The ShakeHands community will offer pet parents helpful resources, expert opinions, and a space for community interaction.</p>
                        <div className="add_cart">
                            <button className='button-87'><i class="fa-solid fa-arrow-up-right-from-square me-3"></i> <span>Join Our Community</span></button>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <img src={groups} alt="" />
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Community