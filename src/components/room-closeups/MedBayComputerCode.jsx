import backReturnArrow from '../../assets/GUI/return_arrow_down.png'
import codeCloseup from '../../assets/roomMaps/computerCode_closeup.png'
import '../../styles/computer.css'



function CodeCloseup ({setScene}){


    return(
        <>

            <div className='codeImgBox'> 
                <img src={codeCloseup} className='codeImg' />
            </div>

        
            <div onClick={() => setScene('medbay')} className='drawerReturnButton'>
                <img src={backReturnArrow} className='backArrow' />
            </div>

            <div onClick={() => setScene('computer')} className='backArrowClicky'>

            </div>
        
        </>
    )
}

export default CodeCloseup