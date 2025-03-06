import React from 'react'
import './Header.css'
import logo from '../images/logoMed.png';
import logokel from '../images/KelLogo.png';


export default function Header() {
    const topic = "PhD/MPhil Student Portal"
  return (
    <header>     
	<div class="topicBox">
        <div className='logo'>
            <img className='left' src={logokel}  ></img> 
            <h1 className='h1'>{topic}</h1>
            <img className='right'src={logo}  ></img>
        </div>
     <h2 className='h3'>Faculty of Medicine - University of Kelaniya</h2> 
    
   

      </div>

        </header>
    
  )
}
