import React from 'react'
import './Footer.css'
import { assets } from '../../assets/frontend_assets/assets'

const Footer = () => {
    return (
        <div className='footer' id='footer'>
            <div className='footer-content'>
                <div className='footer-content-left'>
                    <img className='logo' src={assets.logo} />
                    <p>Bite Burger - Your go-to place for the most delicious and fresh burgers in town. Enjoy mouth-watering flavors that will satisfy your cravings!</p>
                    <div className='footer-social-icons'>
                        <img src={assets.facebook_icon} />
                        <img src={assets.twitter_icon} />
                        <img src={assets.linkedin_icon} />
                    </div>
                </div>
                <div className='footer-content-center'>
                    <h2>Company</h2>
                    <ul>
                        <li>Home</li>
                        <li>About us</li>
                        <li>Delivery</li>
                        <li>Privacy policy</li>
                    </ul>
                </div>
                <div className='footer-content-right'>
                    <h2>GET IN TOUCH</h2>
                    <ul>
                        <li>+92 310 0507268</li>
                        <li>biteburger@gmail.com</li>
                    </ul>
                </div>
            </div>
            <hr/>
            <p className='footer-copyright'>
                © {new Date().getFullYear()} Bite Burger - All rights reserved
            </p>
        </div>
    )
}

export default Footer