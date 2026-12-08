import '../../styles/roomStyles.css'
import { useState } from 'react'
import MedBayMap from '../../assets/roomMaps/medbayMap.png'
import doorGif from '../../assets/animationGIFs/Aperature-door-transperent.gif'
import doorClosed from '../../assets/roomAssets/Aperature-door-closed.png'
import { useState } from 'react'

function MedBay({setScene}){
    const [doorState, setDoorState] = useState(doorClosed)

    function transitionDelay(){
        setDoorState(doorGif)
        setTimeout(() => {
            setScene('broomcloset')
        }, 1700)
        
    }


    function HoverBox() {
        const [isHovered, setIsHovered] = useState(false);
    }


    return(
        <>
            <div className='mapBox'>
                <img src={doorState} className='door' />
                <img src={MedBayMap} className='medBayImg'/>
                
            </div>

            <div 
            onClick={() => setScene('broomcloset')} 
            className='doorClicky'
            // onMouseEnter={() => setIsHovered(true)}
            // onMouseLeave={() => setIsHovered(false)}
            // style={{
            //     cursour: 'pointer'
            // }}
            >
                
            </div>

            <div onClick={() => setScene('drawer')} className='drawerClicky'>

            </div>

            <div onClick={() => setScene('computer')} className='computerClicky'>

            </div>

            <div onClick={() => setScene('pod')} className='podClicky'>

            </div>

            <div onClick={transitionDelay} className='doorClicky'>

            </div>
        </>
    )
}

export default MedBay