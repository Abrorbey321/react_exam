import { memo } from 'react';
import './card.css';
const Card = () => {
  return (
  <>
    <section className="adv-section">
     <div className="dflex">
         <div className="adv-header">
        <h2>НАШИ</h2>
        <h3>ПРЕИМУЩЕСТВА</h3>
      </div>

      <p className="adv-text">
        Сервисный центр KRepair является клиентоориентированным,
        на первом месте у нас гарантированное качественное и
        надежное решение задач клиента
      </p>
     </div>

      <div className="adv-cards">
        <div className="adv-card gray">
          <div className="icon-placeholder">🔧</div>
          <h4>Удаленная диагностика</h4>
          <p>
            Проведем предварительную диагностику по видео с
            неисправностью от клиента и сориентируем по стоимости ремонта
          </p>
        </div>

        <div className="adv-card dark">
          <div className="icon-placeholder">📹</div>
          <h4>Покажем причины неисправности</h4>
          <p>
            Сделаем бесплатную диагностику и предоставим видео запись.
            Инженер даст комментарий о причинах неисправности, чтобы у
            вас не осталось сомнений
          </p>
        </div>

        <div className="adv-card red">
          <div className="icon-placeholder">💰</div>
          <h4>Прозрачная цена</h4>
          <p>
            Заранее согласуем цену, честную и конкурентную, которая
            соответствует цене в прайс-листе на нашем сайте
          </p>
        </div>
      </div>
    </section>
  
  
  </>
  );
};

export default memo(Card);