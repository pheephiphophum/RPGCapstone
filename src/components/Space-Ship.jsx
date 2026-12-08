import { Routes, Route } from 'react-router-dom'
import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState, useRef } from 'react'
import '../styles/spaceShip.css'
import '../styles/render.css'
import VisibilityToggle from '../hooks/ToggleVisibility'
import Modal from '../hooks/Modals'
import SelectScene from '../hooks/SceneSelector'
import Inventory from './InventoryPopup'
import Map from './Map'

import Background from '../assets/GUI/stars.gif'
import MapHappy from '../assets/GUI/Map-happy.png'
import MapEvil from '../assets/GUI/Map-evil.png'
import MapDistressed from '../assets/GUI/Map-distressed.png'
import ImTheMap from '../assets/SFX/Im-the-map.mp3'
import ImTheMAAAAp from '../assets/SFX/Im-the-MAAAAp.mp3'
import TransitionSfx from '../assets/SFX/door-sfx.mp3'

import ComputerCodeCloseUp from '../assets/roomMaps/computerCode_closeup.png'
import ComputerScreenCloseUp from '../assets/roomMaps/medbay_computerCloseUp.png'
import MedbayDrawer from '../assets/roomMaps/medbay_drawerCloseup.png'
import MedbayDrawerOpen from '../assets/roomMaps/medbay_drawerOpen.png'
import ComputerMission from '../assets/roomMaps/medbayComputer_mission.png'
import podCloseUp from '../assets/roomMaps/medbayPod_closeup .png'
import BroomCloset from '../assets/animationGIFs/medbay_broomCloset.gif'
import LockerBroomCloset from '../assets/animationGIFs/broomCloset_openLocker.gif'
import BroomOne from '../assets/animationGIFs/broomOne_backlit.gif'
import BroomOneRight from '../assets/animationGIFs/broomOne_right.gif'
import BroomTwo from '../assets/animationGIFs/broomTwo_backlit.gif'
import BroomTwoRight from '../assets/animationGIFs/broomTwo_right.gif'
import chemicalX from '../assets/items/chemicalX2.png'
import glassFlask from '../assets/items/glassFlask.png'



function SpaceShip(){
    const [isOpen, setIsOpen] = useState(false)
    const [mapImage, setMapImage] = useState(MapHappy)
    const [currentScene, setCurrentScene] = useState('medbay')
    const [mapSound, setMapSound] = useState(ImTheMAAAAp)
    
    const interactBoxRef = useRef(null)

    const mappy = new Audio(mapSound)
    
    let mapHover = false
    const TransitionSound = new Audio(TransitionSfx)
    
    // useEffect(() => {   
    //     TransitionSound.play()
    // }, [currentScene])
    
    function mapClick(){
        mappy.play()
        setIsOpen(!isOpen)
        decideMapImage(true, !isOpen)
        mapSound == ImTheMAAAAp ? setMapSound(ImTheMap) : setMapSound(ImTheMAAAAp)
    }

    function decideMapImage(hover, open){
        mapHover = hover
        if(mapHover && !open){
            setMapImage(MapEvil)
        }else if(mapHover  && open){
            setMapImage(MapDistressed)
        }else {
            setMapImage(MapHappy)
        }
    }

    return(
        <>
            {/* <Link to='/stars'> */}
            <div>
                <img src={Background} className="bgImg"/>
            </div>
            {/* </Link> */}
            <div className='interactBox' style={{cursor: 'crosshair'}}>
                <SelectScene  scene={currentScene} setScene={setCurrentScene} className='sceneClass'/>

                <Modal open={isOpen}>
                    <Map />
                </Modal>
            </div>

            <div className='renderBox'>
                <img src={ComputerCodeCloseUp} className='littlebabies'/>
                <img src={ComputerScreenCloseUp} className='littlebabies'/>
                <img src={MedbayDrawer} className='littlebabies'/>
                <img src={MedbayDrawerOpen} className='littlebabies'/>
                <img src={ComputerMission} className='littlebabies'/>
                <img src={podCloseUp} className='littlebabies'/>
                <img src={BroomCloset} className='littlebabies'/>
                <img src={LockerBroomCloset} className='littlebabies'/>
                <img src={BroomOne} className='littlebabies'/>
                <img src={BroomOneRight} className='littlebabies'/>
                <img src={BroomTwo} className='littlebabies'/>
                <img src={BroomTwoRight} className='littlebabies'/>
                <img src={chemicalX} className='littlebabies'/>
                <img src={glassFlask} className='littlebabies'/>
            </div>

            <div className='buttonBox'>
                <button className='mergeButton' > Merge </button>

                <Inventory/>
                
                <img onClick={mapClick} onMouseOver={() => decideMapImage(true, isOpen)} onMouseLeave={() => decideMapImage(false, isOpen)} src={mapImage} className='mapButton'/>
            </div>
        </>
    )
}

export default SpaceShip