import { Container } from '@mui/system'
import React from 'react'
import img from "./images/image 3.png"

function Price() {
  return (
    <div>
        <h1 className="text-[40px] text-center mb-[40px] mt-[50px]">Покупай в рассрочку!</h1>
        <Container>
        <div className="flex justify-around flex-wrap">
            <div className='flex flex-col'>
                <b>Ваша новая кухня без денег и предоплаты!</b>
                <b>рассрочка 12 месяцев</b>
                <label>Ваш Бюджет € : </label>
                <input className='px-[20px] py-[5px] border rounded-[15px] my-[10px]' type="text" value={3000} />
                <label>Промежуток Рассрочки В Месяцах : </label>
                <input className='px-[20px] py-[5px] border rounded-[15px] my-[10px]' type="text" value={6} />
                <label>Первоначальный Взнос % :</label>
                <input className='px-[20px] py-[5px] border rounded-[15px] my-[10px]' type="text" value={"10%"} />
                <input className='px-[20px] py-[5px] border rounded-[15px] my-[10px]' type="text" placeholder='Ваш Имя:' />
                <input className='px-[20px] py-[5px] border rounded-[15px] my-[10px]' type="text" placeholder='Ваш телефон:' />
                <button className='bg-[#FFCC29] px-[30px] py-[10px] rounded-[15px]'>Отправить заявку на рассрочку</button>
            </div>
            <div className='lg:w-[50%] mb-[100px] max-lg:my-[30px]'>
                <img src={img} alt="img" />
            </div>
        </div>
        </Container>
    </div>
  )
}

export default Price