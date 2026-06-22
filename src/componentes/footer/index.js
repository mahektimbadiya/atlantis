import React from "react";
import atlantis from "../../assets/images/Atlantis_Logo.webp";
import "./footer.scss";
export default function FooterSection() {
  return (
    <footer>
      <div class="footerWrapper">
        <div class="footertop">
          <div class="footerimage">
            <img src={atlantis} alt="atlantis" />
          </div>
          <div class="footercontent">
            <div class="content">
              <h3>Atlantis Resorts</h3>
              <p class="firstp">Atlantis Dubai</p>
              <p>Atlantis Sanya</p>
            </div>
            <div class="content">
              <h3>Terms & Conditions</h3>
              <p class="firstp">Privacy Policy</p>
              <p>Website Terms | Atlantis</p>
            </div>
            <div class="content">
              <h3>Kerzner</h3>
              <p class="firstp">Kerzner International</p>
              <p>One&Only</p>
              <p>Rare Finds</p>
              <p>Siro</p>
              <p>Careers</p>
            </div>
          </div>
        </div>
        <div class="footerbottom">
          <div class="copyright">
            <p>2026 © Kerzner International Limited. All Rights Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
