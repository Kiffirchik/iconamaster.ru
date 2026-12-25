export function buildContactLinks(contacts = {}, iconTitle, intent = 'consultation') {
  const whatsapp = String(contacts.whatsapp || '').replace(/\D/g, '');
  const phone = String(contacts.phone || '').replace(/\D/g, '');
  const email = String(contacts.email || '').trim();
  const viewing = intent === 'viewing';
  const murals = intent === 'murals';
  const commission = intent === 'commission';
  const restoration = intent === 'restoration';
  const subject = restoration
    ? 'Реставрация иконы'
    : commission
    ? 'Написание иконы на заказ'
    : murals
    ? 'Консультация по расчистке настенных храмовых росписей'
    : viewing
    ? `Личный просмотр${iconTitle ? ` иконы «${iconTitle}»` : ' икон мастерской'}`
    : iconTitle ? `Консультация об иконе «${iconTitle}»` : 'Консультация в иконописной мастерской';
  const body = restoration
    ? 'Здравствуйте! Хочу обсудить реставрацию иконы. Могу прислать фотографии и размеры.'
    : commission
    ? 'Здравствуйте! Хочу заказать написание иконы. Подскажите, пожалуйста, стоимость и сроки.'
    : murals
    ? 'Здравствуйте! Нужна консультация по расчистке настенных храмовых росписей.'
    : viewing
    ? `Здравствуйте! Хочу назначить личный просмотр${iconTitle ? ` иконы «${iconTitle}»` : ' икон мастерской'}.`
    : iconTitle
      ? `Здравствуйте! Хочу получить консультацию об иконе «${iconTitle}».`
      : 'Здравствуйте! Хочу получить консультацию об иконах мастерской.';

  return {
    whatsapp: whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(body)}` : null,
    phone: phone ? `tel:+${phone}` : null,
    email: email ? `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` : null
  };
}
