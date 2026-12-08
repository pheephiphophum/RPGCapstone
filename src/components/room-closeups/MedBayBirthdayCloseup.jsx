import backReturnArrow from '../../assets/GUI/return_arrow_down.png'
import birthdayCloseups from '../../assets/roomMaps/computerBirthday_closeup.png'
import '../../styles/computer.css'



function BirthdayCloseup ({setScene}){


    return(
        <>

            <div className='birthdayImgBox'> 
                <img src={birthdayCloseups} className='birthdayImg' />
            </div>

        
            <div onClick={() => setScene('medbay')} className='drawerReturnButton'>
                <img src={backReturnArrow} className='backArrow' />
            </div>

            <div onClick={() => setScene('computer')} className='backArrowClicky'>

            </div>
        
        </>
    )
}

export default BirthdayCloseup