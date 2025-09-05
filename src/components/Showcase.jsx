import { Container } from "@mui/system";
import React from "react";
import "./Showcase.css";
import img from "./images/Vector.png"

function Showcase() {
  return (
    <div className="Showcase pb-[150px]">
      <Container>
        <div className="text-center text-white pt-[240px]">
          <h1 className="text-[70px] font-bold ">КУХНИ НА ЗАКАЗ</h1>
          <p className="text-[22px]">
            Стильная кухня от производителя по цене на 20% ниже рынка
          </p>
        </div>
        <div className="list flex flex-col text-white w-[300px] mx-auto mt-[20px]">
          <p className="flex mb-[10px]">
          <img className="mx-[10px] max-h-[24px]" src={img} alt="img" />
            <span className="text-[#FFCC29] mx-[5px]">Бесплатный</span>дизайн проект
          </p>
          <p className="flex mb-[10px]">
          <img className="mx-[10px] max-h-[24px]" src={img} alt="img" />
            Гарантия <span className="text-[#FFCC29] mx-[5px]">лучшей Цены</span>
          </p>
          <p className="flex mb-[10px]">
          <img className="mx-[10px] max-h-[24px]" src={img} alt="img" />
            Производство от <span className="text-[#FFCC29] mx-[5px]">25 до 45 дней</span>
          </p>
          <p className="flex mb-[10px]">
          <img className="mx-[10px] max-h-[24px]" src={img} alt="img" />
            Гарантийное <span className="text-[#FFCC29] mx-[5px]">обслуживание 5</span>
          </p>
        <div className="mx-auto mt-[25px]">
            <button className='bg-[#FFCC29] px-[30px] py-[10px] rounded-[15px] text-black'>Бесплатная консультация </button>
        </div>
        </div>
      </Container>
    </div>
  );
}

export default Showcase;
