import React, { useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/frontend_assets/assets'
import { Link } from 'react-router-dom'

const Navbar = (props) => {

    const [manu, setManu] = useState('home')

    const { setShowLogin } = props

    return (
        <div className='navbar'>
            <Link to='/' > <img src={assets.logo} alt='' className='logo' /> </Link>
            <ul className='navbar-manu'>
                <Link to='/' onClick={() => setManu('home')} className={manu === 'home' ? 'active' : ''}>home</Link>
                <a href='#explore-manu' onClick={() => setManu('manu')} className={manu === 'manu' ? 'active' : ''}>manu</a>
                <a href='#reviews' onClick={() => setManu('mobile-app')} className={manu === 'mobile-app' ? 'active' : ''}>reviews</a>
                <a href='#footer' onClick={() => setManu('contact-us')} className={manu === 'contact-us' ? 'active' : ''}>contact us</a>
            </ul>
            <div className='navbar-right'>
                <img src={assets.search_icon} alt='' />
                <div className='navbar-search-icon'>
                    <Link to='cart' >  <img src={assets.basket_icon} alt='' /> </Link>
                    <div className='dot'></div>
                </div>
                <button onClick={() => setShowLogin(true)}>sign in</button>
            </div>
        </div>
    )
}

export default Navbar