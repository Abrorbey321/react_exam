import { memo } from 'react';
import phoneImg from '../../assets/iphone.png';
import img1 from '../../assets/kalonka.png';
import img2 from '../../assets/gildirak.png';
import img3 from '../../assets/tv.png';


import './home.css';
import Card from '../../components/card.jsx';


function Home(){
  return (
<> <div className="service-page">


      {/* --- AUDIO BLOCK --- */}
      <div className="service-card1">
        <div className="service-left">
          <h3>
            Ремонт <span>аудио техники</span>
          </h3>

          <div className="service-list">
            <ul>
              <li>→ Ремонт микрофонов</li>
              <li>→ Ремонт рекордеров</li>
            </ul>
            <ul>
              <li>→ Ремонт радиосистем</li>
              <li>→ Ремонт радиосинхронизаторов</li>
            </ul>
          </div>
        </div>

        <div className="service-right">
          <img
            src={img1}
            alt="audio"
          />
        </div>
      </div>

      {/* --- PHOTO/VIDEO BLOCK --- */}
      <div className="service-card">
        <div className="service-left">
          <h3>
            Ремонт <span>фото/видео техники</span>
          </h3>

          <div className="service-list three-col">
            <ul>
              <li>→ Ремонт видеосендеров</li>
              <li>→ Ремонт вспышек для фотоаппаратов</li>
              <li>→ Ремонт квадрокоптеров</li>
              <li>→ Ремонт накамерных мониторов</li>
            </ul>

            <ul>
              <li>→ Ремонт объективов</li>
              <li>→ Ремонт портативных осветителей</li>
              <li>→ Ремонт стабилизаторов</li>
              <li>→ Ремонт осветителей</li>
            </ul>

            <ul>
              <li>→ Ремонт слайдеров</li>
              <li>→ Ремонт кинокамер</li>
            </ul>
          </div>
        </div>

        <div className="service-right">
          <img
            src={img1}
            alt="camera"
          />
        </div>
      </div>

    </div>
        <div className="service-page">

      {/* ====== TELEFONLAR ====== */}
      <div className="service-card2">
        <div className="service-left">
          <h3>
            Ремонт <span>телефонов</span>
          </h3>

          <div className="service-list three-col">
            <ul>
              <li>→ iPhone 13 Pro MAX</li>
              <li>→ iPhone 13 Pro</li>
              <li>→ iPhone 13</li>
              <li>→ iPhone 13 mini</li>
              <li>→ iPhone 12 Pro MAX</li>
              <li>→ iPhone 12 Pro</li>
              <li>→ iPhone 12</li>
              <li>→ iPhone 12 mini</li>
            </ul>

            <ul>
              <li>→ iPhone 11 Pro MAX</li>
              <li>→ iPhone 11 Pro</li>
              <li>→ iPhone 11</li>
              <li>→ iPhone XS MAX</li>
              <li>→ iPhone XS</li>
              <li>→ iPhone XR</li>
            </ul>

            <ul>
              <li>→ iPhone X</li>
              <li>→ iPhone 8 Plus</li>
              <li>→ iPhone 8</li>
            </ul>
          </div>
        </div>

        <div className="service-right">
          <img src={phoneImg} alt="phones" />
        </div>
      </div>

      {/* ====== ELECTRO TRANSPORT ====== */}
      <div className="service-card1">
        <div className="service-left">
          <h3>
            Ремонт <span>электротранспорта</span>
          </h3>

          <div className="service-list two-col">
            <ul>
              <li>→ Ремонт сегвеев</li>
              <li>→ Ремонт моноколес</li>
              <li>→ Ремонт гироскутеров</li>
            </ul>

            <ul>
              <li>→ Ремонт электросамокатов</li>
              <li>→ Ремонт электровелосипедов</li>
            </ul>
          </div>
        </div>

        <div className="service-right">
          <img src={img2} alt="gt" />
        </div>
      </div>

      {/* ====== TV ====== */}
      <div className="service-card1">
        <div className="service-left">
          <h3>
            Ремонт <span>телевизоров</span>
          </h3>

          <ul className="single-list">
            <li>→ Ремонт телевизоров</li>
          </ul>
        </div>

        <div className="service-right">
          <img src={img3} alt="tv" />
        </div>
      </div>

    </div>
<Card />

</>  
  );
};

export default memo(Home);