import backReturnArrow from '../../assets/GUI/return_arrow_down.png'
import missionCloseup from '../../assets/roomMaps/medbayComputer_mission.png'
import '../../styles/computer.css'



function MissionCloseup ({setScene}){


    return(
        <>

            <div className='missionImgBox'> 
                <img src={missionCloseup} className='missionImg' />
            </div>

        
            <div onClick={() => setScene('medbay')} className='drawerReturnButton'>
                <img src={backReturnArrow} className='backArrow' />
            </div>

            <div onClick={() => setScene('computer')} className='backArrowClicky'>

            </div>
        
        </>
    )
}

export default MissionCloseup