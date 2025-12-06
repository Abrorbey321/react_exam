import { memo, useState } from 'react';
import './contact.css';
import Card from '../../components/card';

function Contact() {
    const services = [
    "Ремонт микрофонов",
    "Ремонт рекордеров",
    "Ремонт радиосистем",
    "Ремонт радиосинхронизаторов"
  ];
  const brands = [
    "7Artisans",
    "BOLING",
    "PortKeys",
    "SYNCO",
    "Godox",
    "SmallRig"
  ];

  const [index, setIndex] = useState(0);

  const prev = () => {
    setIndex((prev) => (prev === 0 ? brands.length - 1 : prev - 1));
  };

  const next = () => {
    setIndex((prev) => (prev === brands.length - 1 ? 0 : prev + 1));
  };

  const reviews = [
    {
      name: "Анастасия",
      date: "2022-02-23",
      text: "Спасибо большое сервисному центру. Удобный график работы. Можно записаться через социальные сети. Дают гарантию, что самое главное...",
      rating: 5
    },
    {
      name: "Ирек",
      date: "2022-07-21",
      text: "Спасибо большое сервисному центру. Удобный график работы. Можно записаться через социальные сети. Дают гарантию, что самое главное...",
      rating: 4
    },
    {
      name: "Евгения",
      date: "2022-05-22",
      text: "Спасибо большое сервисному центру. Удобный график работы. Можно записаться через социальные сети. Дают гарантию, что самое главное...",
      rating: 5
    }
  ];

  return (
    <>
 <div className="audio-wrapper">

      {/* ---------- TOP TITLE SECTION ---------- */}
      <div className="audio-header">
        <div>
          <h2 className="audio-title">РЕМОНТ</h2>
          <h3 className="audio-subtitle">АУДИОТЕХНИКИ</h3>
        </div>

        <p className="audio-description">
          Мы выполняем качественный ремонт аудиотехники, включая колонки, усилители 
          и прочее оборудование, выдаем гарантию и имеем необходимые запчасти в наличии
        </p>
      </div>

      {/* ---------- SERVICE BUTTONS ---------- */}
      <div className="audio-grid">
        {services.map((item, index) => (
          <div key={index} className="audio-box">
            {item}
          </div>
        ))}
      </div>

      {/* ---------- WHAT WE FIX SECTION ---------- */}
      <h2 className="what-title">
        Что мы <span className="pink">ремонтируем</span>
      </h2>

      <div className="what-grid">

        <p className="what-text">
          Мы специализируемся на ремонте сценических и студийных микрофонов, 
          хорошо разбираемся в особенностях работы как проводных, так и 
          беспроводных версий. Нередко у них возникает поломка конденсатора, 
          отходят контакты, теряется радиосвязь. Такое случается из-за окисления 
          материалов или после падения. Проблема может проявляться в виде 
          посторонних шумов (шипение, клацание) или отсутствием звука.
          <br /><br />
          Наш специалист выполнит диагностику устройства, найдёт причину 
          поломки, озвучит, какой ремонт звукового оборудования потребуется, 
          и назовет цену. Приступаем к работе только после согласования с клиентом.
        </p>

        <p className="what-text">
          Часто к нам обращаются за ремонтом рекордеров, используемых для 
          студийной и внестудийной записи звука. У такого оборудования могут быть 
          программные ошибки, неправильные настройки, сбои, которые наши мастера 
          обнаружат и устранят. Ремонт аудио аппаратуры может потребовать замены 
          привода для записи на диск или установку другого носителя, иногда 
          требуется пайка нового преобразователя сигнала и других узлов.
          Все это есть у нас в сервисе аудиотехники, что помогает сэкономить ваше время.
          <br /><br />
          Ремонт аудио колонок нуждается в замене динамиков, восстановлении 
          электрических цепей, устранении вибраций и дребезжания для обеспечения 
          чистого акустического эффекта. Все это выполняют наши специалисты.
        </p>

      </div>
    </div>









    
      <Card />

      <div className="brands-reviews-wrapper">
        <h2 className="brands-title">МЫ РАБОТАЕМ С ЭТИМИ БРЕНДАМИ</h2>
        <h3 className="brands-subtitle">И НЕ ТОЛЬКО</h3>

        <div className="brands-slider">
          <button className="arrow-btn" onClick={prev}>❮</button>

          <div className="brand-card">{brands[index]}</div> 
          <div className="brand-card">{brands[(index + 1) % brands.length]}</div>
          <div className="brand-card">{brands[(index + 2) % brands.length]}</div>

          <button className="arrow-btn" onClick={next}>❯</button>
        </div>

        <div className="dots">
          {brands.map((_, idx) => (
            <span
              key={idx}
              className={idx === index ? "dot active" : "dot"}
            ></span>
          ))}
        </div>

        <h2 className="reviews-title">ОТЗЫВЫ НАШИХ</h2>
        <h3 className="reviews-subtitle">КЛИЕНТОВ</h3>

        <div className="reviews-row">
          {reviews.map((rev, i) => (
            <div className="review-card" key={i}>
              <div className="review-header">
                <strong>{rev.name}</strong>
                <span className="review-date">Дата: {rev.date}</span>
              </div>

              <p className="review-text">{rev.text}</p>

              <a href="#" className="read-more">Читать полностью</a>

              <div className="stars">
                {"★".repeat(rev.rating)}{" "}
                {"☆".repeat(5 - rev.rating)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default memo(Contact);
