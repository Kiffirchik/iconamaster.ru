import { ConsultationLinks } from '../components/ConsultationLinks.jsx';
import { OrderRequestButton } from '../components/OrderRequestButton.jsx';

const examples = [
  {
    title: 'Именная икона',
    slug: 'panteleimon-tselitel-kiot',
    description: 'Образ святого, в честь которого назван человек. Расскажите, кому предназначена икона, и мы поможем с выбором.',
    message: 'Хочу заказать именную икону.',
  },
  {
    title: 'Мерная икона',
    image: { src: '/assets/pages/measure-icon-3.jpg', width: 383, height: 822, alt: 'Мерная икона со святым в полный рост' },
    description: 'Святого пишут в полный рост. Высота иконы равна росту ребёнка при рождении.',
    message: 'Хочу заказать мерную икону.',
    href: '/measure-icon',
  },
  {
    title: 'Венчальная пара',
    slug: 'venchalnaya-para-vsederzhitel-kazanskaya',
    description: 'Два образа для венчания — Спаситель и Божия Матерь. Вместе подберём размер и оформление обеих икон.',
    message: 'Хочу заказать венчальную пару.',
  },
];

export function CommissionPage({ icons }) {
  return (
    <main id="main-content" className="commission">
      <header className="commission__hero">
        <div>
          <p className="eyebrow">Семейная мастерская с 1991 года</p>
          <h1>Иконы на заказ</h1>
          <p className="commission__lead">Пишем иконы вручную для дома и храма, к&nbsp;крещению и венчанию. Поможем выбрать образ, размер и оформление.</p>
          <p>Стоимость и срок согласуем с вами до начала работы.</p>
          <div className="commission__actions">
            <OrderRequestButton commission />
            <ConsultationLinks topic="commission" primaryOnly />
          </div>
          <a className="commission__catalog" href="/collection">Посмотреть иконы в наличии →</a>
        </div>
        <img className="commission__photo" src="/assets/workshop/iconographer-at-work.jpeg"
          width="1200" height="1600" fetchPriority="high" alt="Иконописец с кистью за рабочим столом в мастерской" />
      </header>

      <section className="commission__examples" aria-labelledby="examples-title">
        <h2 id="examples-title">Какую икону выбрать</h2>
        <div className="commission__works">
          {examples.map((example) => {
            const image = example.image ?? icons.find((icon) => icon.slug === example.slug)?.images[0];
            return (
              <article key={example.title}>
                {image && <a className="commission__image" data-live-visible={example.slug} href={image.src}
                  target="_blank" rel="noopener" aria-label={`Увеличить фотографию — ${example.title} (в новой вкладке)`}>
                  <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" />
                </a>}
                <div className="commission__description">
                  <h3>{example.title}</h3>
                  <p>{example.description}{example.href && <> <a href={example.href}>Подробнее</a></>}</p>
                  <OrderRequestButton commission initialMessage={example.message} label="Узнать стоимость →" className="commission__inquiry" />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="commission__process" aria-labelledby="process-title">
        <div>
          <h2 id="process-title">Как мы работаем</h2>
          <ol>
            <li>
              <h3>Выбираем образ</h3>
              <p>Расскажите, для кого предназначена икона и где она будет стоять. Если у вас есть пример, пришлите фотографию в WhatsApp.</p>
            </li>
            <li>
              <h3>Согласуем стоимость и срок</h3>
              <p>Обсудим размер доски, сложность композиции, золочение и киот. Если икона нужна к определённому дню, назовите дату сразу.</p>
            </li>
            <li>
              <h3>Пишем икону</h3>
              <p>В мастерской мы сами готовим клей и краски. Минеральные пигменты перетираем со связующим на основе яичного желтка. Так получается яичная темпера.</p>
              <a href="/articles/icon-painting-pigments">Как мы готовим краски →</a>
            </li>
          </ol>
          <a href="/#blessing-title">Патриаршие грамоты мастерской →</a>
        </div>
        <aside className="commission__contact" aria-labelledby="inquiry-title">
          <h2 id="inquiry-title">Обсудить заказ</h2>
          <p>Можно начать с вопроса. Оставьте телефон или электронную почту, и мы свяжемся с вами.</p>
          <OrderRequestButton commission label="Оставить заявку" />
          <ConsultationLinks topic="commission" compact />
        </aside>
      </section>
    </main>
  );
}
