import '../../styles/roomStyles.css'
import '../../styles/computer.css'
import backReturnArrow from '../../assets/GUI/return_arrow_down.png'
import computerCloseupImg from '../../assets/roomMaps/medbay_computerCloseUp.png'


function ComputerCloseup ({setScene}){

    return(
        <>
        
            <div className='computerImgBox'>
                <img src={computerCloseupImg} className='computerImg'/>
            </div>


            <div onClick={() => setScene('medbay')} className='drawerReturnButton'>
                <img src={backReturnArrow} className='backArrow' />
            </div>

            <div onClick={() => setScene('mission')} className='missionClicky'>

            </div>

            <div onClick={() => setScene('code')} className='codeClicky'>
                
            </div>
        
        </>
    )
}

export default ComputerCloseup