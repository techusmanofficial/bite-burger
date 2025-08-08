import React from 'react'
import './MobileApp.css'
import { assets } from '../../assets/frontend_assets/assets'

const MobileApp = () => {
    return (
        <div className='mobile-app' id='mobile-app'>
            <div className='mobile-app-content'>
                <div className='mobile-app-left'>
                    <h3>DOWNLOAD MOBILE APP AND</h3>
                    <h2>SAVE UP T0 20%</h2>
                    <p>Download the Bite Burger mobile app and enjoy quick access to our delicious menu</p>
                    <div className='content-image'>
                        <img src={assets.app_store} />
                        <img src={assets.play_store} />
                    </div>
                </div>

                <div className='mobile-app-image'>
                    <img src={assets.e_shop} />
                </div>
            </div>
        </div>
    )
}

export default MobileApp