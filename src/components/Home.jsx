import { Container } from "@mui/system";
import React from "react";
import Showcase from "./Showcase";
import img1 from "./images/Group 10.png";
import img2 from "./images/Group 11.png";
import img3 from "./images/Group 12.png";
import img4 from "./images/Group 13.png";
import img5 from "./images/Group 14.png";
import img from "./images/2 (5).png";
import group1 from "./images/Group 27.png";
import group2 from "./images/Group 28.png";
import group3 from "./images/Group 29.png";
import img6 from "./images/Group 35.png";
import img7 from "./images/Group 36.png";
import img8 from "./images/Group 37.png";
import img9 from "./images/Group 38.png";
import img10 from "./images/5 (2).png";
import Inp from "./Inp";
import video from "./images/image 2.png"
import work1 from "./images/work1.png"
import work2 from "./images/work2.png"
import work3 from "./images/work3.png"
import work4 from "./images/work4.png"
import work5 from "./images/work5.png"
import profile1 from "./images/profile1.png"
import profile2 from "./images/profile2.png"
import profile3 from "./images/profile3.png"
import xato1 from "./images/xato1.png"
import xato2 from "./images/xato2.png"
import xato3 from "./images/xato3.png"
import xato4 from "./images/xato4.png"
import blog1 from "./images/blog1.png"
import blog2 from "./images/blog2.png"
import blog3 from "./images/blog 3.png"
import Price from "./Price";


function Home() {
  let list = [img1, img2, img3, img4, img5];
  let list2 = [
    group1,
    group2,
    group3,
    group1,
    group2,
    group3,
    group1,
    group2,
    group3,
    group1,
    group2,
    group3,
    group1,
    group2,
    group3,
  ];
  let list3 = [
    {
        img : work1,
        h1 : "Запись",
        p : "Запишитесь на консультацию по телефону или онлайн"
    },
    {
        img : work2,
        h1 : "Замер",
        p : "Снимем замеры стен и потолков, рекомендуем, как провести коммуникации, определим размещение секции"
    },
    {
        img : work3,
        h1 : "Дизайн",
        p : "Дизайнер разрабатывает дизайн проект по вашим пожеланиям, подбирает материалы, учитывая планировку и ваш бюджет"
    },
    {
        img : work4,
        h1 : "Производство",
        p : "Срок изготовления кухни от 25 дней"
    },
    {
        img : work5,
        h1 : "Монтаж",
        p : "Быстро и качественно установим мебель и встраиваемую технику"
    }
  ]
  let list4 = [
    {
        img : profile1,
        name: "Татьяна",
        job : "Дизайнер",
        p : "Кухня должна быть одновременно красивой и удобной. Любит сложные, нестандартные и яркие проекты."
    },
    {
        img : profile2,
        name: "Светлана",
        job : "Дизайнер",
        p : "Дизайнер с 20 летним опытом работы с мебелью. Работала на крупнейших молдавских фабриках, досконально разбирается в устройстве кухонь."
    },
    {
        img : profile3,
        name: "Кристиан",
        job : "Дизайнер",
        p : "Опыт работы 5 лет. Художник, преподает в школе дизайна. Делает в кухнях акцент на эстетике и красоте."
    },
  ]
  let list5 = [xato1, xato2, xato3, xato4]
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
      <Showcase />
      <Container sx={{ marginY: "40px" }}>
        <h1 className="text-center my-[40px] font-semibold text-[43px]">
          Все еще не можете определиться с выбором кухни?
        </h1>
        <div className="grid gap-4 lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-1">
          {list.map((elem, index) => {
            return <img className="mx-auto" src={elem} alt="img" />;
          })}
        </div>
      </Container>
      <div className="my-[80px] ">
        <img src={img} alt="img" />
      </div>
      <h1 className="text-center my-[40px] font-semibold text-[43px]">
        Наши работы
      </h1>
      <Container>
        <div className="grid gap-4 lg:grid-cols-3 md:grid-cols-2 my-[70px]">
          {list2.map((elem) => {
            return (
              <div>
                <img className="mx-auto" src={elem} alt="img" />
              </div>
            );
          })}
        </div>
      </Container>
      <h1 className="text-center my-[40px] font-semibold text-[43px]">
        Наши преймущества
      </h1>
      <Container>
        <div className="grid gap-4 lg:grid-cols-4 md:grid-cols-2 my-[50px]">
          <div>
            <img className="mx-auto" src={img6} alt="img" />
          </div>
          <div>
            <img className="mx-auto" src={img7} alt="img" />
          </div>
          <div>
            <img className="mx-auto" src={img8} alt="img" />
          </div>
          <div>
            <img className="mx-auto" src={img9} alt="img" />
          </div>
        </div>
      </Container>
      <div className="my-[80px] ">
        <img src={img10} alt="img" />
      </div>
      <Inp />
      <div className="text-center">
        <h1 className="text-[40px] mb-[40px]">Миссия Amatto</h1>
        <p>
          Мы стремимся создать идеальное пространство в котором человеку будет
          комфортно находиться, отдыхать, готовить и весело проводить время со
          своими друзьями и близкими.
        </p>
        <Container>
            <img src={video} alt="img" className="my-[60px]" />
        </Container>
      </div>
      <div>
      <h1 className="text-[40px] text-center mb-[40px]">Как выстроен процесс работы с нашими клиентами</h1>
          <div className="grid gap-4 lg:grid-cols-5 my-[60px]">
                {list3.map((elem) => {
                    return(
                        <div className="text-center mx-auto shadow-md p-[10px] rounded-[10px]">
                            <img src={elem.img} alt="img" className="mx-auto" />
                            <h3 className="my-[10px] text-[20px] font-bold">{elem.h1}</h3>
                            <p>{elem.p}</p>
                        </div>
                    )
                })}
          </div>
    </div>
    <h1 className="text-[40px] text-center mb-[40px]">Доверьте вашу кухню профессионалам</h1>
    <div className="flex justify-evenly flex-wrap">
        {list4.map((elem) => {
            return(
                <div className="text-center my-[80px]">
                    <img src={elem.img} alt="img" />
                    <div className="w-[260px]  mx-auto">
                        <b className="my-[10px]">{elem.name}</b>
                        <p className="text-gray-400 my-[10px]">{elem.job}</p>
                        <p className="text-gray-600 my-[10px] text-[16px]">{elem.p}</p>
                    </div>
                </div>
            )
        })}
    </div>
    <h1 className="text-[40px] text-center mb-[40px]">Четыре ошибки при выборе кухни</h1>
    <div className="grid gap-4 lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 my-[70px]">
        {list5.map((elem) => {
            return(
                <div className="mx-auto"><img src={elem} alt="img" /></div>
            )
        })}
    </div>
    <Inp/>
    <Price/>
    <h1 className="text-[40px] text-center mb-[40px]">Блог</h1>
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
    </div>
  );
}

export default Home;
