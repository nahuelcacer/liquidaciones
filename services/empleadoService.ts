import { db } from "@/config/firebaseConfig";
import { collection, getDocs, addDoc, serverTimestamp, deleteDoc, doc, getDoc, updateDoc } from "firebase/firestore";
import { Empleado, CuentaBancaria } from "@/types/empleado";

const COLLECTION_NAME = "personal";

/**
 * Obtiene todos los empleados desde Firebase
 */
export const getEmpleados = async (): Promise<Empleado[]> => {
    try {
        const empleadosCollection = collection(db, COLLECTION_NAME);
        const snapshot = await getDocs(empleadosCollection);
        
        const empleadosData = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as Empleado[];
        
        return empleadosData;
    } catch (error) {
        console.error("❌ Error al obtener empleados:", error);
        throw error;
    }
};

/**
 * Agrega un nuevo empleado a Firebase
 */
export const addEmpleado = async (empleado: { nombre: string; institucionId: number }): Promise<string> => {
    try {
        const docRef = await addDoc(collection(db, COLLECTION_NAME), {
            nombre: empleado.nombre.trim(),
            institucionId: empleado.institucionId,
            createdAt: serverTimestamp()
        });
        console.log("✅ Empleado agregado con ID:", docRef.id);
        return docRef.id;
    } catch (error) {
        console.error("❌ Error al agregar empleado:", error);
        throw error;
    }
};

/**
 * Elimina un empleado de Firebase
 */
export const deleteEmpleado = async (id: string): Promise<void> => {
    try {
        await deleteDoc(doc(db, COLLECTION_NAME, id));
        console.log("✅ Empleado eliminado:", id);
    } catch (error) {
        console.error("❌ Error al eliminar empleado:", error);
        throw error;
    }
};


export const getEmpleadoById = async (id: string): Promise<Empleado | null> => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Empleado;
        } else {
            console.warn("⚠️ No se encontró empleado con ID:", id);
            return null;
        }
    } catch (error) {
        console.error("❌ Error al obtener empleado por ID:", error);
        throw error;
    }
};

/**
 * Actualiza las cuentas bancarias de un empleado
 */
export const updateCuentasEmpleado = async (id: string, cuentas: CuentaBancaria[]): Promise<void> => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        await updateDoc(docRef, {
            cuentas: cuentas
        });
        console.log("✅ Cuentas actualizadas para empleado:", id);
    } catch (error) {
        console.error("❌ Error al actualizar cuentas:", error);
        throw error;
    }
};

/**
 * Agrega una cuenta bancaria a un empleado
 */
export const agregarCuentaEmpleado = async (id: string, cuenta: CuentaBancaria): Promise<void> => {
    try {
        const empleado = await getEmpleadoById(id);
        if (!empleado) {
            throw new Error("Empleado no encontrado");
        }
        
        const cuentasActuales = empleado.cuentas || [];
        const nuevasCuentas = [...cuentasActuales, cuenta];
        
        await updateCuentasEmpleado(id, nuevasCuentas);
        console.log("✅ Cuenta agregada al empleado:", id);
    } catch (error) {
        console.error("❌ Error al agregar cuenta:", error);
        throw error;
    }
};

/**
 * Elimina una cuenta bancaria de un empleado
 */
export const eliminarCuentaEmpleado = async (id: string, cuentaIndex: number): Promise<void> => {
    try {
        const empleado = await getEmpleadoById(id);
        if (!empleado) {
            throw new Error("Empleado no encontrado");
        }
        
        const cuentasActuales = empleado.cuentas || [];
        const nuevasCuentas = cuentasActuales.filter((_, index) => index !== cuentaIndex);
        
        await updateCuentasEmpleado(id, nuevasCuentas);
        console.log("✅ Cuenta eliminada del empleado:", id);
    } catch (error) {
        console.error("❌ Error al eliminar cuenta:", error);
        throw error;
    }
};

/**
 * Actualiza la posición de un empleado
 */
export const updatePosicionEmpleado = async (id: string, posicion: number): Promise<void> => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        await updateDoc(docRef, {
            posicion: posicion
        });
        console.log("✅ Posición actualizada para empleado:", id, "- Nueva posición:", posicion);
    } catch (error) {
        console.error("❌ Error al actualizar posición:", error);
        throw error;
    }
};