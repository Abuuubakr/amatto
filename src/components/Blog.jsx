import React from 'react'
import blog1 from "./images/blog1.png"
import blog2 from "./images/blog2.png"
import blog3 from "./images/blog 3.png"
import Inp from './Inp'

function Blog() {
    let blog = [
        {
            img : blog1,
            date : "март 11, 2022",
            h1 : "Из чего складывается стоимость кухни?",
            p : "рассказывает дизайнер Светлана",
            button : "Прочесть за 7 минут"
        },
        {
            img : blog2,
            date : "март 11, 2022",
            h1 : "Из чего складывается стоимость кухни?",
            p : "рассказывает дизайнер Светлана",
            button : "Прочесть за 7 минут"
        },
        {
            img : blog3,
            date : "март 11, 2022",
            h1 : "Из чего складывается стоимость кухни?",
            p : "рассказывает дизайнер Светлана",
            button : "Прочесть за 7 минут"
        },
        {
            img : blog1,
            date : "март 11, 2022",
            h1 : "Из чего складывается стоимость кухни?",
            p : "рассказывает дизайнер Светлана",
            button : "Прочесть за 7 минут"
        },
        {
            img : blog2,
            date : "март 11, 2022",
            h1 : "Из чего складывается стоимость кухни?",
            p : "рассказывает дизайнер Светлана",
            button : "Прочесть за 7 минут"
        },
        {
            img : blog3,
            date : "март 11, 2022",
            h1 : "Из чего складывается стоимость кухни?",
            p : "рассказывает дизайнер Светлана",
            button : "Прочесть за 7 минут"
        }
    ]
  return (
    <div>
        <div className='h-[300px] text-center my-auto pt-[100px] bg-[#FFCC29] text-[60px] mb-[60px]'>Блог</div>
        <div className="grid gap-4 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
            {blog.map((elem) =>{
                return(
                    <div className="mx-auto mb-[70px]">
                        <img src={elem.img} alt="img" />
                        <p className="text-[15px] my-[10px]">{elem.date}</p>
                        <h2 className="text-[27px] w-[300px] my-[10px] font-bold">{elem.h1}</h2>
                        <p className='text-18px my-[10px]'>{elem.p}</p>
                        <button className='bg-[#FFCC29] py-[10px] px-[30px] rounded-[12px]'>{elem.button}</button>
                    </div>
                )
            })}
        </div>
        <Inp/>
    </div>
  )
}

export default Blog