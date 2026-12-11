import backReturnArrow from '../../assets/GUI/return_arrow_down.png'
import miscCloseup from '../../assets/roomMaps/computerMisc_closeup.png'
import '../../styles/roomStyles.css'


function MiscCloseup ({setScene}){


    return(
        <>

            <div className='miscImgBox'> 
                <img src={miscCloseup} className='miscImg' />
            </div>
        
            <div onClick={() => setScene('medbay')} className='drawerReturnButton'>
                <img src={backReturnArrow} className='backArrow' />
            </div>

            <div onClick={() => setScene('computer')} className='generalClicky'>

            </div>

            <div onClick={() => setScene('patient')} className='patientClicky'>
                
            </div>

        
        </>
    )
}

export default MiscCloseup