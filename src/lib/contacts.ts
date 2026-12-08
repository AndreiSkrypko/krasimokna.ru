/** Номер для звонков на сайте РФ (шапка, подвал, кнопки «Позвонить»). */
export const SITE_PHONE_E164 = "+79168725631";
export const SITE_PHONE_DISPLAY = "+7 (916) 872-56-31";

/**
 * Контакты как на krasimokna.by. Отличается только номер для звонка выше.
 * Заявки с форм уходят в тот же Telegram-бот (см. telegram-bot.ts).
 */
const MESSENGER_PHONE_E164 = "+375295769395";

export type SocialLink = {
  id: "instagram" | "telegram" | "viber";
  label: string;
  href: string;
  hint: string;
};

export const socialLinks: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/krasimoknaby/",
    hint: "@krasimoknaby",
  },
  {
    id: "telegram",
    label: "Telegram",
    href: `https://t.me/${MESSENGER_PHONE_E164}`,
    hint: "Написать в Telegram",
  },
  {
    id: "viber",
    label: "Viber",
    href: `viber://chat?number=${encodeURIComponent(MESSENGER_PHONE_E164)}`,
    hint: "Написать в Viber",
  },
];
