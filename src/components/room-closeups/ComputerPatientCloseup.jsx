import backReturnArrow from '../../assets/GUI/return_arrow_down.png'
import patientCloseup from '../../assets/roomMaps/computerPatient_closeup.png'
import '../../styles/roomStyles.css'

function PatientCloseup ({setScene}){


    return(
        <>

            <div className='patientImgBox'> 
                <img src={patientCloseup} className='patientImg' />
            </div>
        
            <div onClick={() => setScene('medbay')} className='drawerReturnButton'>
                <img src={backReturnArrow} className='backArrow' />
            </div>

            <div onClick={() => setScene('computer')} className='generalClicky'>

            </div>

            <div onClick={() => setScene('misc')} className='miscClicky'>
                
            </div>
        
        </>
    )
}

export default PatientCloseup