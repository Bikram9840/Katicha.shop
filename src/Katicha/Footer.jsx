import React from 'react'
import { FaWhatsappSquare } from "react-icons/fa"
import { CiMail } from "react-icons/ci"
import { FaLocationDot } from "react-icons/fa6"
import { GiCash } from "react-icons/gi"


const Footer = () => {
  return (
    <div className='bg-orange-500 h-50 py-10   flex justify-around text-white'>
        <div className='list-none  '>
            <li>Katicha.shop</li>
            <br/>
            <li>Facebook - Katicha</li>
            <br/>
            <li>www.KatichaShop.com</li>
            <br/>
            <li></li>
        </div>
        <div>
            <div className='flex  gap-2 '>
            <FaLocationDot className='m-1' />
            <h1>Location - Jorpati, Boudha , Kathmandu</h1>
            </div>
            <br/>
            <div className='flex  gap-2 '>
             <FaWhatsappSquare className='m-1'/>
            <h1>  Whatsapp-9766880747</h1>
            </div>
            <br/>
            <div className='flex  gap-2'>
            <CiMail className='m-1' />
            <h1>Bikramlord@gmail.com</h1>
            </div>
        </div>
        <div>
            <div className='flex gap-3 '>
            <h1>Cash in delivery</h1>
            <GiCash className='text-10 text-3xl text-black'/>
            </div>
            <br/>
            <h1>100% refund</h1>
            <br/>
            <h1>Opening hour 
            <br/>
            (sun to fri from 10am to 5pm)
            </h1>
        </div>

    </div>
  )
}

export default Footer