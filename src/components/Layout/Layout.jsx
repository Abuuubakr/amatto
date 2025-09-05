import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import logo from "../images/Group.png"
import { Container } from "@mui/material"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faPhone, faLocationDot, faEnvelope } from "@fortawesome/free-solid-svg-icons"
import { faFacebookF, faLinkedinIn, faInstagram, faViber, faYoutube, faWhatsapp } from "@fortawesome/free-brands-svg-icons"
function Layout() {
    let list = [
        {
            text : "Главная",
            to : "/"
        },
        {
            text : "Блог",
            to : "/blog"
        },
        {
            text : "О нас",
            to : "/contact"
        },
        {
            text : "Рассрочка",
            to : "/about"
        },
    ]
  return (
    <div className='mb-[40px]'>
        <nav className='flex justify-around flex-wrap items-center  shadow-md py-[30px]'>
            <div className="">
                <img src={logo} alt="logo" />
            </div>
            <div className="flex flex-wrap my-[20px]">
                {list.map((elem, index) => {
                    return(
                        <Link className='text-[16px] font-medium mx-[15px]' to={elem.to}>{elem.text}</Link>
                    )
                })}
            </div>
            <div>
                <button className='bg-[#FFCC29] px-[30px] py-[10px] rounded-[15px]'>+373 68 159 759</button>
            </div>
        </nav>
        <Outlet/>
        
        <div className='grid gap-4 lg:grid-cols-4 md:grid-cols-2 justify-evenly mx-auto max-w-[90%]'>
            <div className='mx-auto'>
                <img className='w-[220px]' src={logo} alt="logo" />
                <div className='mt-[20px]'>
                <FontAwesomeIcon className='bg-[#FFCC29] rounded-full py-[6px] mx-[5px]  px-[8px]' icon={faFacebookF} />
                <FontAwesomeIcon className='bg-[#FFCC29] rounded-full p-[6px] mx-[5px] ' icon={faLinkedinIn} />
                <FontAwesomeIcon className='bg-[#FFCC29] rounded-full p-[6px] mx-[5px] ' icon={faInstagram} />
                <FontAwesomeIcon className='bg-[#FFCC29] rounded-full p-[6px] mx-[5px] ' icon={faViber} />
                <FontAwesomeIcon className='bg-[#FFCC29] rounded-full p-[6px] mx-[5px] ' icon={faYoutube} />
                <FontAwesomeIcon className='bg-[#FFCC29] rounded-full p-[6px] mx-[5px] ' icon={faWhatsapp} />
                </div>
            </div>
            <div className='leading-[40px] mx-auto max-sm:hidden'>
                <h1 className='text-[20px] font-sans font-bold'>Republic of Moldova</h1>
                <p><FontAwesomeIcon icon={faLocationDot} className='mr-[5px] text-[#FFCC29]' /> Chisinau,15/2 Trandafirilor Str.</p>
                <p><FontAwesomeIcon icon={faPhone} className='mr-[5px] text-[#FFCC29]' /> +373 68 159 759</p>
                <p><FontAwesomeIcon icon={faEnvelope} className='mr-[5px] text-[#FFCC29]' /> hello@amatto.md</p>
            </div>
            <div className='leading-[40px] mx-auto max-sm:hidden'>
                <h1 className='text-[20px] font-sans font-bold'>Republic of Moldova</h1>
                <p><FontAwesomeIcon icon={faLocationDot} className='mr-[5px] text-[#FFCC29]' /> Chisinau,15/2 Trandafirilor Str.</p>
                <p><FontAwesomeIcon icon={faPhone} className='mr-[5px] text-[#FFCC29]' /> +373 68 159 759</p>
                <p><FontAwesomeIcon icon={faEnvelope} className='mr-[5px] text-[#FFCC29]' /> hello@amatto.md</p>
            </div>
            <div className='leading-[40px] mx-auto max-sm:hidden'>
                <h1 className='text-[20px] font-sans font-bold'>Republic of Moldova</h1>
                <p><FontAwesomeIcon icon={faLocationDot} className='mr-[5px] text-[#FFCC29]' /> Chisinau,15/2 Trandafirilor Str.</p>
                <p><FontAwesomeIcon icon={faPhone} className='mr-[5px] text-[#FFCC29]' /> +373 68 159 759</p>
                <p><FontAwesomeIcon icon={faEnvelope} className='mr-[5px] text-[#FFCC29]' /> hello@amatto.md</p>
            </div>
            <div className="flex flex-col  lg:ml-[60px] md:ml-[90px]">
                {list.map((elem, index) => {
                    return(
                        <Link className='text-[16px] font-normal my-[10px]' to={elem.to}>{elem.text}</Link>
                    )
                })}
            </div>
            <div className='leading-[40px] mx-auto'>
                <h1 className='text-[20px] font-sans font-bold'>Republic of Moldova</h1>
                <p><FontAwesomeIcon icon={faLocationDot} className='mr-[5px] text-[#FFCC29]' /> Chisinau,15/2 Trandafirilor Str.</p>
                <p><FontAwesomeIcon icon={faPhone} className='mr-[5px] text-[#FFCC29]' /> +373 68 159 759</p>
                <p><FontAwesomeIcon icon={faEnvelope} className='mr-[5px] text-[#FFCC29]' /> hello@amatto.md</p>
            </div>
            <div className='leading-[40px] mx-auto'>
                <h1 className='text-[20px] font-sans font-bold'>Republic of Moldova</h1>
                <p><FontAwesomeIcon icon={faLocationDot} className='mr-[5px] text-[#FFCC29]' /> Chisinau,15/2 Trandafirilor Str.</p>
                <p><FontAwesomeIcon icon={faPhone} className='mr-[5px] text-[#FFCC29]' /> +373 68 159 759</p>
                <p><FontAwesomeIcon icon={faEnvelope} className='mr-[5px] text-[#FFCC29]' /> hello@amatto.md</p>
            </div>
            <div className='leading-[40px] mx-auto'>
                <h1 className='text-[20px] font-sans font-bold'>Republic of Moldova</h1>
                <p><FontAwesomeIcon icon={faLocationDot} className='mr-[5px] text-[#FFCC29]' /> Chisinau,15/2 Trandafirilor Str.</p>
                <p><FontAwesomeIcon icon={faPhone} className='mr-[5px] text-[#FFCC29]' /> +373 68 159 759</p>
                <p><FontAwesomeIcon icon={faEnvelope} className='mr-[5px] text-[#FFCC29]' /> hello@amatto.md</p>
            </div>
        </div>
        
        
    </div>
  )
}

export default Layout