// ===================================================================
//  FICHIER DE RÉGLAGES DU SITE PHYSIFOX
//  Tout ce qui est ici se répercute automatiquement sur toutes les pages.
//  Modifiez uniquement ce qui est entre guillemets ou les nombres.
// ===================================================================

export const site = {
  nom: 'Physifox',
  url: 'https://cours.physifox.fr',

  // --- Tarif ----------------------------------------------------------
  // Prix TTC d'une heure de cours (ce qui est facturé).
  // Le prix « après crédit d'impôt » est calculé tout seul (50 %).
  tarifHoraire: 38,
  tauxCreditImpot: 0.5,
  // Petite mention sous le prix (laissez '' pour ne rien afficher)
  mentionTarif: 'Tarif de lancement 2026-2027',

  // --- Identité légale -----------------------------------------------
  proprietaire: 'Etienne Renard',
  statut: 'entrepreneur individuel',
  adresse: '12 rue de la Réunion, 75020 Paris',
  siret: '803 497 478 00021',
  // Numéro de déclaration Services à la personne (format SAP803497478).
  // Laissez '' tant que vous ne l'avez pas : le site affichera « en cours ».
  numeroSAP: '',
  mentionTVA: 'TVA non applicable, art. 293 B du CGI',
  // Médiateur de la consommation (obligatoire dans les CGV).
  // Remplacez par le nom et le site du médiateur auquel vous adhérez.
  mediateurNom: '[à compléter]',
  mediateurSite: '',

  // Hébergeur du site (obligatoire dans les mentions légales).
  hebergeur: 'GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis — github.com',

  // --- Contact --------------------------------------------------------
  // Téléphone et e-mail sont enregistrés sous forme codée pour que les robots
  // qui fouillent GitHub ne les trouvent pas. Pour les changer, demandez à Claude
  // (ou utilisez la commande : npm run coder -- "votre texte").
  telephoneCode: 'NTMgNDMgOTMgMTggNzA=',
  telephoneLienCode: 'NTM0MzkzMTg3MzMr',
  emailCode: 'cmYueG9maXN5aHBAZW5uZWl0ZQ==',
  // Lien de réservation Cal.com (laissez '' tant qu'il n'existe pas).
  lienCal: '',

  // --- Liens externes -------------------------------------------------
  foxbox: 'https://foxbox.physifox.fr',
  youtube: '', // lien de la future chaîne YouTube, ex. 'https://www.youtube.com/@physifox'
  ficheGoogle: '', // lien de votre future fiche Google Business Profile
  // Code de vérification Google Search Console (balise meta), '' si inutile.
  googleVerification: '',

  // --- Zone d'intervention -------------------------------------------
  zones: ['Est parisien', 'Montreuil', 'Bagnolet', 'Vincennes'],
};

// Décodage au moment de la construction du site (ne pas modifier)
const decoder = (v: string) => [...Buffer.from(v, 'base64').toString('utf8')].reverse().join('');
export const contact = {
  telephone: decoder(site.telephoneCode),
  telephoneLien: decoder(site.telephoneLienCode),
  email: decoder(site.emailCode),
};

// Calculs automatiques (ne pas modifier)
export const prix = {
  heure: site.tarifHoraire,
  heureApresCredit: site.tarifHoraire * (1 - site.tauxCreditImpot),
  deuxHeures: site.tarifHoraire * 2,
  deuxHeuresApresCredit: site.tarifHoraire * 2 * (1 - site.tauxCreditImpot),
};

export const euros = (n: number) =>
  n.toLocaleString('fr-FR', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }) + ' €';

export const sapAffiche = () => (site.numeroSAP ? `Déclaration SAP n° ${site.numeroSAP}` : 'Déclaration SAP en cours');
