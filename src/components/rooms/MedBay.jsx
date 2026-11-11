import '../../styles/roomStyles.css'
import MedBayMap from '../../assets/roomMaps/medbayMap.png'

function MedBay({setScene}){



    return(
        <>
            <div className='mapBox'>
                <img src={MedBayMap} className='medBayImg'/>
            </div>

            <div onClick={() => setScene('broomcloset')} className='doorClicky'>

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