import React from "react";
import './entertainment.scss'
import EntertainmentImg from '../../../assets/images/WHITEBeach-Lifestyle-SaturdayBrunch.webp'

export default function Entertainment(){
    return(
        <div className="continer">
            <div className="Entertainment">
                <div className="Entertainment-Inside animate__animated animate__fadeInUp wow">
                    <div className="Entertainment-Img">
                        <img src={EntertainmentImg} alt="Entertainment"></img>
                    </div>
                    <div className="Entertainment-Text">
                        <h2>Non-Stop Entertainment</h2>
                        <span></span>
                        <p>Atlantis Resorts are the quintessential day through to night entertainment destinations, offering a range of activities suitable for guests of all ages.</p>
                        <div className="Entertainment-button">
                            <button>EXPLORE</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}