import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth"; 
import { auth , db  } from "@/firebase";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";

export async function inscrire(email: string, password: string, username: string, pseudo: string ="", photoURL: string = "", bio :string = "") {
    const resultat = createUserWithEmailAndPassword(auth , email, password);
    const user = (await resultat).user ;
    await updateProfile(user , { displayName: username, photoURL: photoURL });

    await setDoc(doc(db , "Users" , user.uid),{
        email,
        username,
        photoURL,
        bio,
        createdAt : serverTimestamp(),
    });
    return user ;
   
}

export async function  login(email: string, password: string) {
    
}