import { createUserWithEmailAndPassword, updateProfile, signInWithEmailAndPassword, signOut } from "firebase/auth"; 
import { auth , db  } from "@/firebase";
import { doc,  setDoc, Timestamp, updateDoc } from "firebase/firestore";
import type { UserProfile } from "@/types/troc";

export async function inscrire(email: string, password: string, username: string, pseudo: string ="",  bio :string = ""): Promise<UserProfile> {
    const resultat = createUserWithEmailAndPassword(auth , email, password);
    const user = (await resultat).user ;
    await updateProfile(user , { displayName: username});

    const profil : UserProfile = {
        uid : user.uid,
        username,
        email,
        pseudo,
        fcmTokens:[],
        bio ,
        createdAt: Timestamp ,
    };
    await setDoc(doc(db,"Users", user.uid ), profil);
    
    return profil ;
   
}

export async function  login(email: string, password: string) {
    const resultat = signInWithEmailAndPassword(auth, email, password);
    const user = (await resultat).user ;
    return user;
}

export async function  logout() {
    await signOut(auth);
}

