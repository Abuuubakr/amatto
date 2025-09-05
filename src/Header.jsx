import React from "react";
import logo from "./components/images/лого.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { Link } from 'react-router-dom'

function Header() {
  let pages = [
    {
      text: "Работы",
      to: "/",
    },
    {
      text: "Объекты",
      to: "/blog",
    },
    {
      text: "Материалы",
      to: "/contact",
    },
  ];
  return (
    <div>
      <nav className="bg-[#1D1D1D] flex justify-around items-center  flex-wrap py-[20px]">
        <div className="max-md:mb-[20px]">
          <Link to="/">
            <img className="m-auto" src={logo} alt="logo" />
          </Link>
        </div>
        <div className="max-md:mb-[20px]">
          <ul className="flex text-white justify-around uppercase flex-wrap">
            {pages.map((elem, index) => {
              return (
                <li className="mx-[10px]">
                  <Link to={elem.to}>{elem.text}</Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="max-md:mb-[20px]">
          <span className="text-[#D7B56D] ">
            <FontAwesomeIcon className="mx-[10px]" icon={faPhone} />
            <span className="text-[20px]">8 (800) 222-65-05</span>
          </span>
        </div>
      </nav>
    </div>
  );
}

export default Header;
