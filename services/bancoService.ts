import { db } from "@/config/firebaseConfig";
import { addDoc, collection, getDocs, serverTimestamp } from "firebase/firestore";
import { Bancos } from "@/types/bancos";

const COLLECTION_NAME = "bancos";

const bancosCollection = collection(db, COLLECTION_NAME);

export const addBancos = async (banco: { nombre: string; codigo: string }): Promise<string> => {
    try {
        const docRef = await addDoc(bancosCollection, {
            nombre: banco.nombre.trim(),
            codigo: banco.codigo.trim(),
            createdAt: serverTimestamp()
        });
        return docRef.id;
    } catch (error) {
        console.error("❌ Error al agregar banco:", error);
        throw error;
    }
};
export const getBancos = async (): Promise<Bancos[]> => {
    try {
        const snapshot = await getDocs(bancosCollection);
        const bancosData = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as Bancos[];
        return bancosData;
    } catch (error) {
        console.error("❌ Error al obtener bancos:", error);
        throw error;
    }
};

