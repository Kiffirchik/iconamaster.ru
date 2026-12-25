import { ConsultationLinks } from '../components/ConsultationLinks.jsx';
import { ContentSections } from '../components/ContentSections.jsx';
import { useContent } from '../content/ContentProvider.jsx';

function Photograph({ src, alt, width, height, priority = false }) {
  return (
    <a className="restoration__photo" href={src} target="_blank" rel="noopener"
      aria-label={`Увеличить — ${alt} (в новой вкладке)`}>
      <img src={src} alt={alt} width={width} height={height}
        loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="10" cy="10" r="6.8" />
        <path d="M15 15l6 6M7 10h6M10 7v6" />
      </svg>
    </a>
  );
}

function RestorationContacts() {
  return <ConsultationLinks topic="restoration" primaryLabel="Отправить фото в WhatsApp" />;
}

export function RestorationPage({ page }) {
  const { bundle } = useContent();
  // The original article starts with an icon gallery, followed by the mural essay and its photos.
  const sections = page.sections ?? [];
  const galleryIndex = sections.findIndex(section => section.type === 'gallery');
  const examples = sections[galleryIndex]?.images ?? [];
  const murals = sections.slice(galleryIndex + 1).filter(section =>
    !section.paragraphs?.some(paragraph => paragraph.startsWith('WhatsApp ')));

  return (
    <main id="main-content" className="restoration">
      <header className="restoration__hero">
        <div className="restoration__intro">
          <p className="eyebrow">Семейная мастерская с 1991 года</p>
          <h1>Реставрация икон</h1>
          <p className="restoration__lead">Восстанавливаем старинные и семейные иконы, бережно сохраняя авторскую живопись.</p>
        </div>
        <figure className="restoration__comparison">
          <Photograph src="/assets/restoration/archangel-before-after.jpeg" width="1600" height="965"
            alt="Икона Архангела Михаила на коне до и после реставрации" priority />
          <figcaption className="restoration__labels">
            <span>До реставрации</span><span>После реставрации</span>
          </figcaption>
        </figure>
        <div className="restoration__enquiry">
          <p>Пришлите фото и размеры иконы, чтобы обсудить с мастером стоимость и сроки реставрации.</p>
          <RestorationContacts />
        </div>
      </header>

      <section className="restoration__process" aria-labelledby="process-title">
        <Photograph src="/assets/restoration/master.jpeg" width="1554" height="1600"
          alt="Реставратор рассматривает живопись иконы под микроскопом" />
        <div>
          <h2 id="process-title">Как показать икону мастеру</h2>
          <ol>
            <li>
              <h3>Сфотографируйте икону</h3>
              <p>Снимите обе стороны целиком при дневном свете, без вспышки. Покажите повреждения крупным планом. Укажите высоту и ширину в сантиметрах.</p>
            </li>
            <li>
              <h3>Обсудите стоимость и сроки</h3>
              <p>По снимкам мастер предварительно оценит объём работ. Цена и срок зависят от состояния доски и красочного слоя. Их согласуем с вами после осмотра иконы.</p>
            </li>
            <li>
              <h3>Договоритесь о передаче</h3>
              <p>Привезите икону <a href="/contacts">в мастерскую в Брёхове</a> или передайте курьером. Принимаем иконы со всей России. Заранее обсудим доставку туда и обратно.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="restoration__examples" aria-labelledby="examples-title">
        <p className="eyebrow">Из мастерской</p>
        <h2 id="examples-title">Икона Георгия Победоносца</h2>
        <figure>
          <Photograph src="/assets/restoration/george-stages.jpeg" width="1600" height="680"
            alt="Чудо Георгия о змие. Три фотографии одной иконы на разных этапах реставрации" />
          <figcaption className="restoration__labels">
            <span>До работы</span><span>В процессе</span><span>После</span>
          </figcaption>
        </figure>
        {examples.length > 0 && (
          <details>
            <summary>Ещё примеры реставрации икон</summary>
            <div className="restoration__archive">
              {examples.map((image, index) => (
                <Photograph key={image.src} {...image} alt={`Реставрация иконы, пример ${index + 1}`} />
              ))}
            </div>
          </details>
        )}
      </section>

      <section className="restoration__large" aria-labelledby="large-title">
        <h2 id="large-title">Мастер и храмовые иконы</h2>
        <figure>
          <Photograph src="/assets/restoration/archangel.jpeg" width="1281" height="1600"
            alt="Мастер рядом с большой иконой Архангела Михаила у деревянного храма" />
          <figcaption>Архангел Михаил</figcaption>
        </figure>
        <figure>
          <Photograph src="/assets/restoration/panteleimon.jpeg" width="1255" height="1600"
            alt="Мастер рядом с иконой святого Пантелеимона в храме" />
          <figcaption>Святой Пантелеимон</figcaption>
        </figure>
      </section>

      <section className="restoration__contact" aria-labelledby="enquiry-title">
        <div>
          <h2 id="enquiry-title">Обсудить реставрацию</h2>
          <p>Прикрепите снимки иконы в чате или отправьте их по электронной почте.</p>
          {bundle?.contacts?.address?.display && <a href="/contacts">{bundle.contacts.address.display}</a>}
        </div>
        <RestorationContacts />
      </section>

      <aside className="restoration__murals" aria-labelledby="murals-title">
        <h2 id="murals-title">Храмовые росписи</h2>
        <a href="/raschistka-hramovyh-rospisey">Расчистка настенных росписей →</a>
        {murals.length > 0 && (
          <details>
            <summary>Как мы работаем в храмах</summary>
            <ContentSections sections={murals} />
          </details>
        )}
      </aside>
    </main>
  );
}
