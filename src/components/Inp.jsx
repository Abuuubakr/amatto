import React from "react";

function Inp() {
  return (
    <div className="bg-[#FFCC29] py-[80px] text-center text-black my-[60px]">
      <h1 className="text-[40px] font-semibold my-[10px] text-[#39373A] w-[60%] mx-auto">
        Получите бесплатно дизайн проект кухни и консультацию дизайнера
      </h1>
      <p className="my-[20px]">Вы узнаете точную стоимость вашей кухни и получите 3D-проект</p>
      <input className="mt-[20px] mr-[20px] px-[40px] py-[6px] rounded-[12px] mb-[20px]" type="text" placeholder="Ваш телефон" />
      <button className="bg-[#39373A] text-white px-[12px] py-[6px] rounded-[10px]">Записаться</button>
    </div>
  );
}

export default Inp;
