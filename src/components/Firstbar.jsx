import React from 'react'

import compas from '../assets/images/compas.png'
import growth from '../assets/images/growth.png'
import meassage from '../assets/images/fmeassage.png'
import star from '../assets/images/star.png'
import global from '../assets/images/global.png'
import stock from '../assets/images/stock.png'
import man from '../assets/images/men.png'
import woman from '../assets/images/woman.png'
import girl from '../assets/images/girl.png'
import housekeper from '../assets/images/housekeeper.png'
import men from '../assets/images/men.png'
import plus from '../assets/images/addition.png'




function Firstbar() {
  return (
    <div className='Firstbar'>
      <div className="f1">
        <div className="f11"><img src={compas} alt="" /></div>
        <div className="f12"><img src={star} alt="" /></div>
          <div className="f13"><img src={meassage} alt="" /></div>
            <div className="f14"><img src={growth} alt="" /></div>
              <div className="f15"><img src={global} alt="" /></div>
                <div className="f16"><img src={stock} alt="" /></div>
      </div>
      <div className="f2"></div>
      <div className="f3">
        <div className="f31"><img src={men} alt="" /></div>
        <div className="f32"><img src={housekeper} alt="" /></div>
        <div className="f33"><img src={girl} alt="" /></div>
        <div className="f34"><img src={man} alt="" /></div>
        <div className="f35"><img src={plus} alt="" /></div>
      </div>
    </div>
  )
}

export default Firstbar
