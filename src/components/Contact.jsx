import React from "react";
import "./Contact.css";
import image from "./images/image.png";
import image2 from "./images/image2.png";
import Inp from "./Inp";

function Contact() {
  return (
    <div>
      <div className="show h-[350px] text-center my-auto  flex items-center text-white  text-[60px] max-md:text-[45px] max-sm:text-[40px] mb-[60px]">
        <h1 className="mx-auto">Из чего складывается стоимость кухни?</h1>
      </div>
      <div className="grid gap-4 lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 mb-[100px]">
        <div className="mx-auto w-[90%] my-[20px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
          Pellentesque sit amet porttitor eget dolor morbi non arcu. Lorem sed
          risus ultricies tristique nulla aliquet. Fames ac turpis egestas
          maecenas pharetra convallis posuere morbi.
          <br />
          Arcu felis bibendum ut tristique. Vitae elementum curabitur vitae nunc
          sed. Viverra justo nec ultrices dui sapien. Sed risus ultricies
          tristique nulla aliquet enim tortor. Fringilla est ullamcorper eget
          nulla facilisi etiam dignissim diam quis. Volutpat blandit aliquam
          etiam erat velit scelerisque in.
          <br />
          Netus et malesuada fames ac turpis egestas integer.
          <br />
          Id neque aliquam vestibulum morbi blandit cursus. Et malesuada fames
          ac turpis egestas. Pellentesque dignissim enim sit amet.
          <br />
          Turpis egestas sed tempus urna et pharetra. At imperdiet dui accumsan
          sit amet nulla facilisi morbi tempus. Ac orci phasellus egestas tellus
          rutrum tellus pellentesque eu tincidunt. Pellentesque dignissim enim
          sit amet venenatis urna.
          <br />
          Turpis cursus in hac habitasse platea dictumst quisque sagittis purus.
          Eget velit aliquet sagittis id consectetur purus ut faucibus pulvinar.
          Gravida rutrum quisque non tellus orci ac. Porttitor lacus luctus
          accumsan tortor posuere ac ut.
        </div>
        <div className="mx-auto">
          <img src={image} alt="img" />
        </div>
        <div className="mx-auto max-lg:mt-[60px]">
          <img src={image} alt="img" />
        </div>
        <div className="mx-auto w-[90%] my-[20px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
          Pellentesque sit amet porttitor eget dolor morbi non arcu. Lorem sed
          risus ultricies tristique nulla aliquet. Fames ac turpis egestas
          maecenas pharetra convallis posuere morbi.
          <br />
          Arcu felis bibendum ut tristique. Vitae elementum curabitur vitae nunc
          sed. Viverra justo nec ultrices dui sapien. Sed risus ultricies
          tristique nulla aliquet enim tortor. Fringilla est ullamcorper eget
          nulla facilisi etiam dignissim diam quis. Volutpat blandit aliquam
          etiam erat velit scelerisque in.
          <br />
          Netus et malesuada fames ac turpis egestas integer.
          <br />
          Id neque aliquam vestibulum morbi blandit cursus. Et malesuada fames
          ac turpis egestas. Pellentesque dignissim enim sit amet.
          <br />
          Turpis egestas sed tempus urna et pharetra. At imperdiet dui accumsan
          sit amet nulla facilisi morbi tempus. Ac orci phasellus egestas tellus
          rutrum tellus pellentesque eu tincidunt. Pellentesque dignissim enim
          sit amet venenatis urna.
          <br />
          Turpis cursus in hac habitasse platea dictumst quisque sagittis purus.
          Eget velit aliquet sagittis id consectetur purus ut faucibus pulvinar.
          Gravida rutrum quisque non tellus orci ac. Porttitor lacus luctus
          accumsan tortor posuere ac ut.
        </div>
      </div>
      <div className="mx-auto w-[85%] mb-[80px]">
        <img src={image2} alt="image" className="max-auto" />
      </div>
      <div>
        <p className="text-center w-[70%] mx-auto mb-[80px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
          Pellentesque sit amet porttitor eget dolor morbi non arcu. Lorem sed
          risus ultricies tristique nulla aliquet. Fames ac turpis egestas
          maecenas pharetra convallis posuere morbi. Arcu felis bibendum ut
          tristique. Vitae elementum curabitur vitae nunc sed. Viverra justo nec
          ultrices dui sapien. Sed risus ultricies tristique nulla aliquet enim
          tortor. Fringilla est ullamcorper eget nulla facilisi etiam dignissim
          diam quis. Volutpat blandit aliquam etiam erat velit scelerisque in.
          Netus et malesuada fames ac turpis egestas integer. Id neque aliquam
          vestibulum morbi blandit cursus. Et malesuada fames ac turpis egestas.
          Pellentesque dignissim enim sit amet. Turpis egestas sed tempus urna
          et pharetra. At imperdiet dui accumsan sit amet nulla facilisi morbi
          tempus. Ac orci phasellus egestas tellus rutrum tellus pellentesque eu
          tincidunt. Pellentesque dignissim enim sit amet venenatis urna. Turpis
          cursus in hac habitasse platea dictumst quisque sagittis purus. Eget
          velit aliquet sagittis id consectetur purus ut faucibus pulvinar.
          Gravida rutrum quisque non tellus orci ac. Porttitor lacus luctus
          accumsan tortor posuere ac ut.
        </p>
      </div>
      <Inp/>
    </div>
  );
}

export default Contact;
