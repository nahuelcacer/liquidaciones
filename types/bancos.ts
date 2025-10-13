export type Bancos = {
    id: string;
    nombre: string;
    codigo: string;
}

export type BancoPropio = {
    institucionId: number; // ID de la institución (opcional)
    banco: Bancos;  // Un banco (no array)
    cuenta: string; // Número de cuenta
}