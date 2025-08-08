import React, { useState } from 'react'
import './Reviews.css'
import { assets } from '../../assets/frontend_assets/assets'

const Reviews = () => {

    const [heartCheck, setHeartCheck] = useState('unActive')

    return (
        <div className='reviews' id='reviews'>
            <h1>Customer Reviews</h1>
            <p className='review-text'>See what our customers are saying about their mouth-watering experiences and why they keep coming back for more!</p>
            <div className='review-container'>
                <div className='reviews-boxs'>
                    <div className='boxs'>
                        <div className='customer-details'>
                            <div className='profile-details'>
                                <img className='author' src={assets.review_author_1} />
                                <div className='name-star'>
                                    <p>Samuel Harper</p>
                                    <img src={assets.rating_starts} />
                                </div>

                            </div>
                        </div>
                        <i
                            onClick={() => setHeartCheck(heartCheck === 'unActive' ? 'Active' : 'unActive')}
                            className={heartCheck === 'unActive' ? 'fa-regular heart fa-heart' : 'fa-solid heart fa-heart'}>
                        </i>
                    </div>
                    <div className='review'>
                        <p>The taste is absolutely delicious, and the service was top-notch. Highly recommend trying their signature burger combos!</p>
                    </div>
                </div>
                <div className='reviews-boxs'>
                    <div className='boxs'>
                        <div className='customer-details'>
                            <div className='profile-details'>
                                <img className='author' src={assets.review_author_2} />
                                <div className='name-star'>
                                    <p>Jessica Warren</p>
                                    <img src={assets.rating_starts} />
                                </div>

                            </div>
                        </div>
                        <i
                            onClick={() => setHeartCheck(heartCheck === 'unActive' ? 'Active' : 'unActive')}
                            className={heartCheck === 'unActive' ? 'fa-regular heart fa-heart' : 'fa-solid heart fa-heart'}>
                        </i>
                    </div>
                    <div className='review'>
                        <p>I love the variety of dishes offered here. Each bite is packed with flavor and freshness—definitely my new favorite spot!</p>
                    </div>
                </div>
                <div className='reviews-boxs'>
                    <div className='boxs'>
                        <div className='customer-details'>
                            <div className='profile-details'>
                                <img className='author' src={assets.review_author_3} />
                                <div className='name-star'>
                                    <p>Thomas Blake</p>
                                    <img src={assets.rating_starts} />
                                </div>

                            </div>
                        </div>
                        <i
                            onClick={() => setHeartCheck(heartCheck === 'unActive' ? 'Active' : 'unActive')}
                            className={heartCheck === 'unActive' ? 'fa-regular heart fa-heart' : 'fa-solid heart fa-heart'}>
                        </i>
                    </div>
                    <div className='review'>
                        <p>incredible experience! From the crispy fries to the juicy burgers, everything was perfect. Can’t wait to visit again!</p>
                    </div>
                </div>
            </div>
            <button className='review-button'>See More</button>
        </div>
    )
}

export default Reviews