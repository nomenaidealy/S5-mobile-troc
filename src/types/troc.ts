import { Timestamp } from "firebase/firestore";

export interface UserProfile {
    uid: string,
    username: string,
    email: string,
    pseudo: string,
    fcmTokens: string[],
    bio: string,
    createdAt?: Timestamp
};

export interface Categorie {
    id: string,
    nom: string
};

export type ConditionObjet = 'Neuf' | 'Très bon état' | 'Bon état' | 'Correct';

export interface ObjetTroc {
    id?: string,
    nom: string,
    condition: ConditionObjet | string,
    categorie_id: string,
    description: string,
    valeurestimee: number,
    photoURL: string,
    photoPath? : string,
    disponibilite: boolean,
    proprio_id: string,
    proprioNom?: string,
    createdAt?: Timestamp
};

export type StatutEchange = 'en_attente' | 'acceptee' | 'refusee' | 'annulee' | 'terminee';

export interface ObjetResume {
    id: string,
    nom: string,
    photo: string
};

export interface ParticipantResume {
    id: string,
    nom: string
};

export interface Echange {
    id?: string,
    objet_demande: ObjetResume,
    objet_propose : ObjetResume,
    offreur: ParticipantResume,
    receveur: ParticipantResume,
    statut: StatutEchange,
    createdAt?: Timestamp,
    updatedAt?: Timestamp
};

export interface Conversation {
    id?: string,
    participants_ids: string[],
    participants: ParticipantResume[],
    objet_id: string,
    lastMessage: string,
    lastMessage_datetime?: Timestamp
};

export interface Message {
    id?: string,
    text: string,
    sender: ParticipantResume,
    isRead: boolean,
    echange_id?: string,
    createdAt?: Timestamp
};