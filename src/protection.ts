// Protection du téléphone et de l'e-mail contre les robots :
// ils ne figurent jamais en clair dans la page. Le navigateur les reconstitue
// seulement quand un visiteur clique (voir le script dans Base.astro).
export const coder = (texte: string) => Buffer.from([...texte].reverse().join(''), 'utf8').toString('base64');

// Lien protégé, en HTML brut (utilisé dans les fichiers Markdown)
export const lienProtege = (type: 'tel' | 'sms' | 'mail', valeur: string, affichage: string, etiquette: string) =>
  `<a href="#contact" class="protege" data-type="${type}" data-v="${coder(valeur)}" data-a="${coder(affichage)}" data-revele="1">${etiquette}</a>`;
