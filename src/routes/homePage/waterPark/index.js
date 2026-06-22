import React from "react";
import "./waterPark.scss"
import WaterParkImg from "../../../assets/images/AquaventureWaterpark-Lifestyle-TridentTower-Shockwave.webp"

export default function WaterPark(){
    return(
        <div className="Water-Park">
            <div className="Water-Park-Inside animate__animated animate__fadeInUp wow">
                <div className="Water-Park-Text">
                    <h2>World’s Largest Waterpark</h2>
                    <span></span>
                    <p>Discover a world of award-winning adventure. A world of water adventures filled with thrilling rides, for the young and the young at heart. Where adventurers ride rapids, whilst thrill seekers defy gravity, and relaxers soak up the sun. Ground-breaking marine animal experiences and once in a lifetime opportunities to interact with the ocean’s most beloved inhabitants.</p>
                    <div className="WaterPark-button">
                        <button>EXPLORE</button>
                    </div>
                </div>
                <div className="Water-Park-img">
                    <img src={WaterParkImg} alt="WaterParkImage"></img>
                </div>
            </div>
        </div>
    )
}