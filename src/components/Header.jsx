import React from 'react'
import '../App.css'
import menu from '../assets/images/menu.png'
import more from '../assets/images/more.png'
import search from '../assets/images/search.png'
import arrow from '../assets/images/arrow.png'
import profile from '../assets/images/profile.png'
import bell from '../assets/images/bell.png'
import wrong from '../assets/images/wrong.png'

function Header() {
  return (
    <div className='Header'>
       <div className="h1"><img src={menu} alt="" /></div>
       <div className="h2"><h2>construtor</h2></div>
       <div className="h3">
        <span>Dashbord</span>
        <span>About us</span>
        <span>news</span>
        <span>user policy</span>
        <span>contact us</span>
        <span><img src={more} alt="" /></span>
       </div>
       <div className="h4">
         <input type="text" />
         <div className="a"><img src={search} alt="" /></div>
         <span>search simlar product</span>
         <div className="b">  <img src={arrow} alt="" /></div>
       
        </div>
        
       <div className="h5">
        <img src={profile} alt="" />
        <span>claytoon cyontos</span>
       </div>
       <div className="h6">
        <img src={bell} alt="" />
          <img src={wrong} alt="" />
       </div>
    </div>
  )
}

export default Header
