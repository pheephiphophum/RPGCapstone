import '../../styles/roomStyles.css'
import { useState } from 'react'
import MedBayMap from '../../assets/roomMaps/medbayMap.png'

function MedBay({setScene}){



    function HoverBox() {
        const [isHovered, setIsHovered] = useState(false);
    }


    return(
        <>
            <div className='mapBox'>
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
        </>
    )
}

export default MedBay