import { ConsultationLinks } from './ConsultationLinks.jsx';
import { useContent } from '../content/ContentProvider.jsx';

const sections = [
  ['Главная', '/'],
  ['Иконы в наличии', '/collection'],
  ['Иконы на заказ', '/ikony-na-zakaz'],
  ['Реставрация', '/restoration'],
  ['Расчистка росписей', '/raschistka-hramovyh-rospisey'],
  ['Статьи', '/articles'],
  ['Видео', '/video'],
  ['Контакты', '/contacts'],
  ['Конфиденциальность и cookie', '/privacy']
];

export function SiteFooter({ onNavigate, route }) {
  const { bundle } = useContent();
  const address = bundle?.contacts?.address;
  const topic = route?.name === 'commission' ? 'commission'
    : route?.name === 'page' && route.slug === 'restoration' ? 'restoration' : undefined;

  function follow(event, path) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    onNavigate?.(path);
  }

  return (
    <footer id="contact" className="site-footer">
      <div className="site-footer__inner">
        <div>
          <p className="site-footer__title">Московская иконописная мастерская</p>
          <p>Работаем с 1991 года</p>
          {address ? <p>{[address.addressLocality, address.addressRegion].join(', ')}</p> : null}
        </div>
        <div>
          <p className="site-footer__label">Консультация</p>
          <ConsultationLinks compact topic={topic}
            whatsappTopic={route?.name === 'page' && route.slug === 'raschistka-hramovyh-rospisey' ? 'murals' : undefined} />
        </div>
        <nav className="site-footer__nav" aria-label="Разделы сайта">
          {sections.map(([label, path]) => (
            <a key={path} href={path} onClick={(event) => follow(event, path)}>
              {label}
            </a>
          ))}
          <button type="button" className="privacy-settings-link" onClick={() => window.dispatchEvent(new Event('iconamaster:privacy-settings'))}>Настройки аналитики</button>
        </nav>
      </div>
    </footer>
  );
}
