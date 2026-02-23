import React from 'react'
import dashboard from '../assets/images/dashboard.png'
import down from '../assets/images/down.png'
import application from '../assets/images/application.png'
import   user from '../assets/images/user.png'
import   arrow from '../assets/images/transfer.png'
import   setting from '../assets/images/settings.png'
import blue from '../assets/images/blue.png'
import up from '../assets/images/up.png'
import bluepoint from '../assets/images/target.png'
import black from '../assets/images/blackpoint.png'
import arrowe from '../assets/images/arrow.png'
import berrow from '../assets/images/blueerrow.png'




function Secondbar() {
  return (
    <div className='Secondbar'>
      <div className="s1"><span>MAIN MENU</span></div>
      <div className="s2">
        <div className="s21">
          <div className="s211"><img src={dashboard} alt="" /></div>
          <div className="s212"><span>Dashboard</span></div>
          <div className="s213"><img src={down} alt="" /></div>
        </div>
        <div className="s22">
          <div className="s221"><img src={application} alt="" /></div>
          <div className="s222"><span>Applications</span></div>
          <div className="s223"><img src={down} alt="" /></div>
        </div>
        <div className="s23">
          <div className="s231"><img src={user} alt="" /></div>
          <div className="s232"><span>client</span>
                <span1>2</span1>    </div>
          <div className="s233"><img src={down} alt="" /></div>
         
        </div>
      </div>
      <div className="s3">
        <div className="s31">
          <div className="s311"><img src={blue} alt="" /></div>
          <div className="s312"><span>Project</span></div>
          <div className="s313"><img src={up} alt="" /></div>
        </div>
        <div className="s32">
          <div className="s321">
            <img src={bluepoint} alt="" />
            <span>coco cola project</span>
            <img src={arrowe} alt="" />
          </div>
          <div className="s322">
            <div className="s3221">
              <img src={black} alt="" />
              <span>link color</span>
              <img src={arrowe} alt="" />
            </div>
            <div className="s3222">
               <img src={bluepoint} alt="" />
              <span>link color</span>
              <img src={berrow} alt="" />
            </div>
            <div className="s3223">
               <img src={black} alt="" />
              <span>link color</span>
              <img src={arrowe} alt="" />
            </div>
            <div className="s3224">
               <img src={black} alt="" />
              <span>link color</span>
              <img src={arrowe} alt="" />
            </div>
          </div>
        </div>
        <div className="s33">
           <div className="s331"> <img src={black} alt="" />
              <span>link color</span>
              <img src={arrowe} alt="" /></div>
           <div className="s332"> <img src={black} alt="" />
              <span>link color</span>
              <img src={arrowe} alt="" /></div>
           <div className="s333"> <img src={black} alt="" />
              <span>link color</span>
              <img src={arrowe} alt="" /></div>
        </div>
      </div>
      <div className="s4">
        <div className="s41"><img src={application} alt="" /></div>
        <div className="s42"><span>application</span></div>
        <div className="s43"><img src={down} alt="" /></div>
      </div>
      <div className="s5"><span>secound menu</span></div>
      <div className="s6">
        <div className="s61"><img src={arrow} alt="" />
        <img src={user} alt="" />
        <img src={setting} alt="" /></div>
        <div className="s62"><span>integration</span>
        <span>user</span>
        <span>setting</span></div>
        <div className="s63">
          <img src={down} alt="" />
        <img src={down} alt="" />
        <img src={down} alt="" />
        
        </div>
      </div>
    </div>
  )
}

export default Secondbar
