import { Institucion } from "@/types/empleado";

export const INSTITUCIONES: Institucion[] = [
    { id: 1, nombre: "COLEGIO DE ESCRIBANOS DEL CHACO" },
    { id: 2, nombre: "CAJA NOTARIAL DEL CHACO" }
];

export const INSTITUCIONES_MAP: { [key: number]: string } = {
    1: "COLEGIO DE ESCRIBANOS DEL CHACO",
    2: "CAJA NOTARIAL DEL CHACO"
};

export const getInstitucionNombre = (id: number): string => {
    return INSTITUCIONES_MAP[id] || `ID: ${id}`;
};
