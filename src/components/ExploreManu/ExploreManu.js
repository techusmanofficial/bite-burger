import React from 'react'
import './ExploreManu.css'
import menu_1 from '../../assets/frontend_assets/menu_1.png'
import menu_2 from '../../assets/frontend_assets/menu_2.png'
import menu_3 from '../../assets/frontend_assets/menu_3.png'
import menu_4 from '../../assets/frontend_assets/menu_4.png'
import menu_5 from '../../assets/frontend_assets/menu_5.png'
import menu_6 from '../../assets/frontend_assets/menu_6.png'
// import menu_7 from '../../assets/frontend_assets/menu_7.png'
// import menu_8 from '../../assets/frontend_assets/menu_8.png'
// import {menu_list} from '../../assets/frontend_assets/assets'

const ExploreManu = (props) => {

    const menu_list = [
        {
            menu_name: "Anda Burger",
            menu_image: menu_1
        },
        {
            menu_name: "Zinger Burger",
            menu_image: menu_2
        },
        {
            menu_name: "Cheese Burger",
            menu_image: menu_3
        },
        {
            menu_name: "Chicken Burger",
            menu_image: menu_4
        },
        {
            menu_name: "Bacon Burger",
            menu_image: menu_5
        },
        {
            menu_name: "Hamburger",
            menu_image: menu_6
        },
        // {
        //     menu_name: "Pasta",
        //     menu_image: menu_7
        // },
        // {
        //     menu_name: "Noodles",
        //     menu_image: menu_8
        // }]
    ]
 const {category, setCategory} = props 

    return (
        <div className='explore-manu' id='explore-manu'>
            <h1>Explore our manu</h1>
            <p className='explore-manu-text'>
                Discover our mouth-watering burgers, crafted with fresh ingredients and classic bites to signature favorites.
            </p>

            <div className='explore-manu-list'>
                {menu_list.map((item, index) => (
                    <div onClick={()=>setCategory(prev=>prev===item.menu_name?'All':item.menu_name)} key={index} className='explore-manu-list-item'>
                        <img className={category===item.menu_name?'active':''} src={item.menu_image} alt={item.menu_name} />
                        <p>{item.menu_name}</p>
                    </div>
                ))}
            </div>
            <hr />

        </div>
    )
}

export default ExploreManu