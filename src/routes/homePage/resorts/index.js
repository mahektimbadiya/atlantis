import React from "react";
import "./resorts.scss"
import resortsimg1 from "../../../assets/images/AtlantisThePalmDayTimeFrontalAerial.webp"
import resortsimg2 from "../../../assets/images/AtlantisTheRoyal-Exterior-Day-Shot3.webp"


export default function Resorts(){
    return(
        <div className="Resorts">
            <div className="container">
                <div className="Resorts-Inside animate__animated animate__fadeInUp wow">
                    <div className="Resorts-One">
                        <h2>Atlantis Resorts</h2>
                        <span></span>
                        <p>Discover a world away from your everyday at our Atlantis resorts in Dubai and China. These iconic entertainment resorts are world famous for their stunning architecture, unique Rooms and Suites, out-of-this-world dining and thrilling attractions such as Aquaventure Waterpark.</p>
                    </div>
                    <div className="Resorts-Two">
                        <div className="Resorts-Cards ">
                            <div className="Resorts-Card-Inside">
                                <div className="Resorts-image">
                                    <img src={resortsimg1} alt="Reaorts"></img>
                                </div>
                                <div className="Resorts-Text">
                                    <h4>Atlantis, The Palm</h4>
                                    <p>This Dubai icon is the ultimate holiday destination for both couples and families to make lifetime memories. From thrill-seekers to foodies, sun lovers to explorers, there is an unforgettable experience for everyone.</p>
                                    <button>EXPLORE</button>
                                </div>
                            </div>
                            <div className="Resorts-Card-Inside">
                                <div className="Resorts-image">
                                    <img src={resortsimg2} alt="Reaorts"></img>
                                </div>
                                <div className="Resorts-Text">
                                    <h4>Atlantis The Royal</h4>
                                    <p>A daring destination resort with extraordinary stays, dining, attractions and entertainment where you’ll be left with a feeling of wonderment. The most anticipated hotel is now open.</p>
                                    <button>EXPLORE</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}