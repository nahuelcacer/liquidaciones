import { BancoPropio } from "@/types/bancos";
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


export const BANCOS_PROPIOS: BancoPropio[] = [
    {
        banco: { id: "1", nombre: "BANCO DEL CHACO", codigo: "911" },
        cuenta: "0003000004650700",
        institucionId: 1
    }
];