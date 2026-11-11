import backReturnArrow from '../../assets/GUI/return_arrow_down.png'
import openDrawer from '../../assets/roomMaps/medbay_drawerOpen.png'
import '../../styles/computer.css'



function OpenDrawerCloseup ({setScene}){


    return(
        <>

            <div className='openDrawerImgBox'> 
                <img src={openDrawer} className='openDrawerImg' />
            </div>

        
            <div onClick={() => setScene('medbay')} className='drawerReturnButton'>
                <img src={backReturnArrow} className='backArrow' />
            </div>
        
            <div onClick={() => setScene('drawer')} className='closeDrawerClicky'>
                
            </div>

        </>
    )
}

export default OpenDrawerCloseup