import openLocker from '../../assets/animationGIFs/broomCloset_openLocker.gif'
import backReturnArrow from '../../assets/GUI/return_arrow_down.png'
import '../../styles/broomCloset.css'


function OpenLocker({setScene}){






    return(
        <>
        
            <div className='interactClosetBox'> 
                <img src={openLocker} className='openlocker' />
            </div>

            <div onClick={() => setScene('broomcloset')} className='closeLockerClicky'>
                                
            </div>       

            <div onClick={() => setScene('medbay')} className='drawerReturnButton'>
                <img src={backReturnArrow} className='backArrow' />
            </div>
        </>
    )
}

export default OpenLocker