import { useState } from 'react'
import '../../styles/broomCloset.css'
import backReturnArrow from '../../assets/GUI/return_arrow_down.png'
import dialogueBorder from '../../assets/GUI/dialogueBorder.png'
import Modal from '../../hooks/Modals'
import MainImage from '../../assets/animationGIFs/medbay_broomCloset.gif'

const lines = [
    "Oh. I'm sorry, I wasn't expecting someone to...",
    "Wait, Who are you? ...WHAT are you?",
    "Haha your mom."
]

function MedBayBroomCloset({setScene}){
    const [isOpen, setIsOpen] = useState(false)
    const [lineIndex, setlineIndex] = useState(false)


    const options = [
        {label: "I am of a superior race.", onSelect: () => { console.log("accepted!"); setIsOpen(false) }  },
        {label: "No, too risky",  onSelect: () => setIsOpen(false) }
    ]


    function handleDialogueBox({ children }){
        if (!isOpen){
            setlineIndex(0)
            setIsOpen(true)
        }

    }

    function nextLine() {
        setlineIndex(prev => prev + 1)
    }

    const isLastLine = lineIndex === lines.length - 1

    return(
        <>
            <div className='invisGuyBox' onClick={handleDialogueBox}> 
                 {isOpen &&
                <div className="dialogueBox" >

                        <div className='textBox'> 
                            <h1>{lines[lineIndex]}</h1>
                        </div>
                        
                    <img src={dialogueBorder} className='boxImg'/>


                    {!isLastLine &&
                        <button onClick={nextLine}>▶</button>}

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
        
        </>
    )
}

export default MedBayBroomCloset