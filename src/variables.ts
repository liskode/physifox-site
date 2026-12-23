// Remplace {{variable}} dans les fichiers Markdown par la valeur du fichier config.ts
import { site, contact, prix, euros, sapAffiche } from './config';
import { lienProtege } from './protection';

export const variables: Record<string, string> = {
  tarif: euros(prix.heure),
  tarif_apres_credit: euros(prix.heureApresCredit),
  tarif_2h: euros(prix.deuxHeures),
  tarif_2h_apres_credit: euros(prix.deuxHeuresApresCredit),
  sap: sapAffiche(),
  numero_sap: site.numeroSAP || '[en cours d’attribution]',
  siret: site.siret,
  adresse: site.adresse,
  mediateur: site.mediateurSite ? `${site.mediateurNom} (${site.mediateurSite})` : site.mediateurNom,
  zones: site.zones.join(', '),
  foxbox: site.foxbox,
  tva: site.mentionTVA,
  hebergeur: site.hebergeur,
  proprietaire: site.proprietaire,
};

const motif = /\{\{\s*([a-z_0-9]+)\s*\}\}/g;
export const remplacer = (texte: string) =>
  texte.replace(motif, (tout, cle) => (cle in variables ? variables[cle] : tout));

// {{telephone}} et {{email}} deviennent des liens protégés contre les robots
const proteges: Record<string, string> = {
  telephone: lienProtege('tel', contact.telephoneLien, contact.telephone, 'afficher le numéro'),
  email: lienProtege('mail', contact.email, contact.email, 'afficher l’adresse e-mail'),
};
const motifProtege = /\{\{\s*(telephone|email)\s*\}\}/;

// Petit plugin « remark » : parcourt le texte et les liens du Markdown
export function remarkVariables() {
  return (arbre: any) => {
    const visiter = (n: any) => {
      if (n.children) {
        n.children = n.children.flatMap((e: any) => {
          if (e.type !== 'text' || !motifProtege.test(e.value)) return [e];
          return e.value.split(/(\{\{\s*(?:telephone|email)\s*\}\})/).filter(Boolean).map((morceau: string) => {
            const m = morceau.match(motifProtege);
            return m ? { type: 'html', value: proteges[m[1]] } : { type: 'text', value: morceau };
          });
        });
      }
      if ((n.type === 'text' || n.type === 'inlineCode') && typeof n.value === 'string') n.value = remplacer(n.value);
      if (n.type === 'link' && typeof n.url === 'string') n.url = remplacer(n.url);
      n.children?.forEach(visiter);
    };
    visiter(arbre);
  };
}
