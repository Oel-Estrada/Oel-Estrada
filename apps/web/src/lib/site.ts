/**
 * Facts about the owner used across the site. Contact data lives only here,
 * so a channel changes in one place.
 */

/**
 * Build date, shown as the sheet's "Updated" field. Counts derived from
 * dates (years of experience) are also fixed at build time; every deploy
 * rebuilds them.
 */
export const BUILD_DATE = new Date().toISOString().slice(0, 10);

export const CONTACT = {
    email: 'oelestradacampos@gmail.com',
    phone: '+79955556081',
    phoneDisplay: '+7 995 555-60-81',
    telegram: 'Oel_Estrada',
    linkedin: 'oel-estrada',
    github: 'Oel-Estrada',
    platzi: 'oelestradacampos',
} as const;

export const LINKS = {
    email: `mailto:${CONTACT.email}`,
    phone: `tel:${CONTACT.phone}`,
    whatsapp: `https://wa.me/${CONTACT.phone.replace('+', '')}`,
    telegram: `https://t.me/${CONTACT.telegram}`,
    linkedin: `https://www.linkedin.com/in/${CONTACT.linkedin}/`,
    github: `https://github.com/${CONTACT.github}`,
    source: `https://github.com/${CONTACT.github}/${CONTACT.github}`,
    platzi: `https://platzi.com/p/${CONTACT.platzi}/`,
} as const;
