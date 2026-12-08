import { Routes, Route } from 'react-router-dom'
import { Link, useNavigate } from 'react-router-dom'
import Background from '../assets/GUI/stars.gif'
import "../styles/Home.css"

function Home(){

    return(
        <>
            <div className='homeScreen'>
                <div className='blackBox'>
                    <h1>Invasion</h1>
                    <h2>You are an alien, curious and bored,<br/> and something flys through space right by you.. inhabited and unexplored.</h2>
                    <p>This is a point and click space-themed adventure game. <br/> Click around and see what you can do!</p>
                    <Link to='/spaceship'>
                        <button className='button'>START</button>
                    </Link>
                </div>
                <div>
                    <img src={Background} className="bgImg"/>
                </div>
                
                
            </div>
            
        </>
    )
}

export default Home