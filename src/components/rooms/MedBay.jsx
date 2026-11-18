import '../../styles/roomStyles.css'
import MedBayMap from '../../assets/roomMaps/medbayMap.png'
import doorGif from '../../assets/animationGIFs/Aperature-door-transperent.gif'
import doorClosed from '../../assets/roomAssets/Aperature-door-closed.png'
import { useState } from 'react'

function MedBay({setScene}){
    const [doorState, setDoorState] = useState(doorClosed)


    return(
        <>
            <div className='mapBox'>
                <img src={doorState} className='door' />
                <img src={MedBayMap} className='medBayImg'/>
                
            </div>

            <div onClick={() => setScene('broomcloset')} className='doorClicky'>

            </div>
        </>
    )
}

export default MedBay