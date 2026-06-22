import React from "react";
import HeroSection from "./heroSection";
import Resorts from "./resorts";
import WaterPark from "./waterPark";
import Options from "./option";
import Entertainment from "./entertainment";

export default function HomePage(){
    return(
        <div>
            <HeroSection/>
            <Resorts/>
            <WaterPark/>
            <Options/>
            <Entertainment/>
        </div>
    )
}