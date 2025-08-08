import React, { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'
import './FoodDisplay.css'
import { FoodItem } from '../FoodItem/FoodItem'

const FoodDisplay = (props) => {

    const {food_list} = useContext(StoreContext)

    const {category} = props

  return (
    <div className='food-disply' id='food-display'>
        <h2>Top burgers near you</h2>
        <div className='food-display-list'>
            {food_list.map((item, index)=>{
              if (category==='All' || category===item.category) {
                return <FoodItem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image} />
              }
            })}
        </div>
    </div>
  )
}

export default FoodDisplay