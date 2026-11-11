import '../../styles/roomStyles.css'
import drawerCloseup from '../../assets/roomMaps/medbay_drawerCloseup.png'
import backReturnArrow from '../../assets/GUI/return_arrow_down.png'



function DrawerCloseup ({setScene}){

    return(
        <>
        
            <div className='drawerImgBox'>
                <img src={drawerCloseup} className='drawerImg'/>
            </div>


            <div onClick={() => setScene('medbay')} className='drawerReturnButton'>
                <img src={backReturnArrow} className='backArrow' />
            </div>

            <div onClick={() => setScene('open')} className='openClicky'>
                
            </div>
        
        </>
    )
}

export default DrawerCloseup