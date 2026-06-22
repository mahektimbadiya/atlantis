import React from "react";
import "./options.scss"
import optionimg1 from "../../../assets/images/DBH_Meat_Fruit.webp"
import optionimg2 from "../../../assets/images/ATR-CELEB-CHEFS-2880x1920px.webp"

export default function Options(){
    return(
        <div className="container">
            <div className="Options animate__animated animate__fadeInUp wow">
                <div className="Options-Text">
                    <h2>Exquisite Dining Options</h2>
                    <span></span>
                    <p>You will never struggle to find the perfect meal at Atlantis with each resort boasting restaurants from numerous world renowned Michelin Star chefs.Explore</p>
                    <button>EXPLORE</button>
                </div>
                <div className="Options-Img">
                    <img src={optionimg1} alt="option"></img>
                    <img src={optionimg2} alt="option"></img>
                </div>
            </div>
        </div>
    )
}