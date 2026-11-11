import '../../styles/roomStyles.css'
import podCloseupImg from '../../assets/roomMaps/medbayPod_closeup .png'
import backReturnArrow from '../../assets/GUI/return_arrow_down.png'



function PodCloseup ({setScene}){

    return(
        <>
        
            <div className='podImgBox'>
                <img src={podCloseupImg} className='podImg'/>
            </div>


            <div onClick={() => setScene('medbay')} className='drawerReturnButton'>
                <img src={backReturnArrow} className='backArrow' />
            </div>
        
        </>
    )
}

export default PodCloseup