import { Timestamp } from "firebase/firestore";


export function formatAriary(montant: number): string {
  return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(montant) + ' Ar';
}

export function formatDate(valeur: Timestamp | Date | string | null | undefined): string {
    if (!valeur) {
        return '';
    }

    const date = valeur instanceof Timestamp ? valeur.toDate(): valeur instanceof Date ? valeur : new Date(valeur);

    return date.toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short'});
}