
import { useState, useEffect } from 'react'

import '../styles/inventory.css'
import Modal from '../hooks/Modals'
import items from '../context/Items'
import test from '../assets/items/glassFlask.png'
import '../assets/items/glassFlask.png'



function InventoryItem({ item }){

    

    function toggleSelect(){
        setIsSelected(!isSelected)


    }

    const [isSelected, setIsSelected] = useState(false)
    
    return (
    
            <div className={isSelected ? 'selectedItem' : 'item'} onClick={toggleSelect} ><img className='itemImage' src={item.imageRef} /></div>
        )
    
}



function Inventory(){
    
    let items = [{
        name: "Glass Flask",
        id: 1,
        mergeable: true,
        selected: false,
        imageRef: '/items/glassFlask.png'
    }]




    
    return (
        <>
        
            <div className='inventoryOverlay' > 

                <div className='inventoryStorage'>
                    {items.map(item => <InventoryItem key={item} item={item} />)}
                </div>
                
            </div>
        
            
        </>
    )
}





export default Inventory
