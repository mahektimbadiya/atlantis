import React from "react";
import "./header.scss"
import atlantislogo from "../../assets/images/Atlantis_Logo.webp"

export default function Header(){
    return(
        <div className="Header-Container">
            <div className="Header">
                <div className="Header-Upper">
                    <div className="Header-Left">
                        <button>EN</button>
                    </div>
                    <div className="Header-Logo">
                        <img src={atlantislogo} alt="Logo"></img>
                    </div>
                    <div></div>
                </div>
                <div className="Header-Down">
                    <p>ATLANTIS DUBAI</p>
                    <p>ATLANTIS SANYA</p>
                    <p>CAREERS</p>
                    <p>NEW DEVELOPMENTS</p>
                </div>
            </div>
        </div>
    )
}