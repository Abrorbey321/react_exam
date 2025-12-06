
import '../components/footer.css';
 function Footer() {
    return (
        <>
<div className="grey">
<div className="hey">
    <h1>У вас остались </h1>
<h1>  <span>вопросы?</span></h1>
</div>
              <div className="wrapper">
                <div className="form-container">
                    <div className="form-left">
                        <h2 className="title">Оставьте заявку</h2>
                        <p className="subtitle">
                            Оставьте заявку, наш менеджер свяжется с Вами в ближайшее время и
                            ответит на все интересующие вопросы.
                        </p>

                        <form className="form">
                            <div className="input-group">
                                <label>Ваше имя:</label>
                                <input type="text" placeholder="Иван" />
                            </div>

                            <div className="input-group">
                                <label>Номер телефона:</label>
                                <input type="text" placeholder="+7 (___) ___-__-__" />
                            </div>

                            <button className="submit-btn" type="submit">Отправить заявку</button>

                            <p className="under-text">
                                Нажимая «отправить», я даю согласие на обработку персональных данных
                            </p>
                        </form>
                    </div>

                    <div className="form-right">
                    </div>
                </div>
            </div>

</div>
<div className="map">
  <div className="malumot">

    <p>Москва, ул  Шарикоподшипниковскаяк.4а</p>
    <p>info@krepair.ru</p>
<p>+7 499 226 29 28</p>
  </div>
</div>




            <footer className="footer">
                <div className="footer-columns">
                    <div>
                        <h4>Каталог товаров</h4>
                        <p>Дизайнерские обои</p>
                        <p>Фирменные обои</p>
                        <p>Виниловые обои</p>
                        <p>Декоративные панели</p>
                        <p>Ткани</p>
                        <p>Клеи и грунты</p>
                    </div>

                    <div>
                        <h4>Наши услуги</h4>
                        <p>Создание уникального дизайна</p>
                        <p>Оформление офисов</p>
                        <p>Функциональный дизайн</p>
                        <p>Печать фотографий и коллажей</p>
                    </div>

                    <div>
                        <h4>О студии</h4>
                        <p>Портфолио</p>
                        <p>Блог</p>
                        <p>Контакты</p>
                    </div>
                </div>
            </footer>
        </>
    );
}

export default Footer;