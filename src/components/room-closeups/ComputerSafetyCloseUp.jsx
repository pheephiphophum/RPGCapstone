import backReturnArrow from '../../assets/GUI/return_arrow_down.png'
import safetyCloseup from '../../assets/roomMaps/computerSafety_closeup.png'
import '../../styles/roomStyles.css'

function SafetyCloseup ({setScene}){


    return(
        <>

            <div className='safetyImgBox'> 
                <img src={safetyCloseup} className='safetyImg' />
            </div>
        
            <div onClick={() => setScene('medbay')} className='drawerReturnButton'>
                <img src={backReturnArrow} className='backArrow' />
            </div>

            <div onClick={() => setScene('computer')} className='backArrowClicky'>

            </div>
        
        </>
    )
}

export default SafetyCloseup