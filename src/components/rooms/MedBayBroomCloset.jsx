import { useState } from 'react'
import '../../styles/broomCloset.css'
import backReturnArrow from '../../assets/GUI/return_arrow_down.png'
import dialogueBorder from '../../assets/GUI/dialogueBorder.png'
import Modal from '../../hooks/Modals'
import MainImage from '../../assets/animationGIFs/medbay_broomCloset.gif'

const lines = {
    0: "Scientist: Oh, I apologize, I wasn't expecting someone to...",
    1: "...Excuse me, are you an alien?",
    2: "Oh, well, you probably can't understand... uhm..",
    // You can stay silent or speak in a unfamiliar language that would be taken as a sign of understanding.

    // These options for when you choose to speak
    3: "I'll take that as a 'Yes, I can' then. Fascinating..",
    4: "How did you safely get inside of our ship? What even are you?",
    5: "Ah, you can't explain such details to me. Let me see..",
    6: "One noise for yes, two for no.. Are you here to harm us?",
    // If you choose yes, the scientist will become frightened and stop talking. If you choose no, he will ask more questions

    // This option is for when you stay silent
    7: "Maybe I should stay quiet and observe.. Do the others know..?",

    // This option is for when you choose yes
    8: '"The Scientist lowers himself behind the brooms and tries to stay motionless."',

    // These options are for when you choose no 
    9: "Ah! Great, very great to know..",
    10: "Are you curious about us as well?"
}

function MedBayBroomCloset({setScene}){
    const [isOpen, setIsOpen] = useState(false)
    const [lineIndex, setlineIndex] = useState(false)
    
    function handleDialogueBox({ children }){
        console.log('oppeeeen', children)
        if (!isOpen){
            setlineIndex(0)
            setIsOpen(true)
        } 
    }
    
    function nextLine() {
        setlineIndex(prev => prev + 1)
    }
    
    const isLastLine = lineIndex === lines.length - 1
    console.log(lineIndex)
    if (lineIndex>4){
        
    }
    
    const options = [
        {label: "Say 'Yes' in your language.", onSelect: () => setlineIndex(3)},
        {label: "Stay silent.",  onSelect: () => setIsOpen(false)}
    ]


    return(
        <>
            <div className='invisGuyBox' onClick={handleDialogueBox}> 
                 {isOpen &&
                <div className="dialogueBox" >
                    
                    <div className='textBox'> 
                        <h1 className='lines'>{lines[lineIndex]}</h1>
                        {/* <img src={dialogueBorder} className='boxImg'/> */}
                     </div>

                    {!isLastLine &&
                        <button onClick={nextLine} className='nxBtn'>▶</button>}

                    {isLastLine &&
                        <div className="options">
                            {options.map((option, index) =>
                                <button key={index} onClick={option.onSelect}>
                                    {option.label}
                                </button>
                            )}
                        </div>}
                </div>}
            </div>
          
            <div className='interactClosetBox'> 
                <img src={MainImage} className='mainImg' />
            </div>

            <div className='invisGuyFeetBox'>

            </div>
        
            <div onClick={() => setScene('medbay')} className='drawerReturnButton'>
                <img src={backReturnArrow} className='backArrow' />
            </div>
        
            <div onClick={() => setScene('openlocker')} className='openLockerClicky'>
                                
            </div>
                            
        </>
    )
}

export default MedBayBroomCloset