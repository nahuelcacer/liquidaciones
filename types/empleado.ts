export interface CuentaBancaria {
    cbu: string;
    banco: string;
    codigoBanco: string;  // Código del banco
    cuenta: string;
    tipo: 'CAJA_AHORRO' | 'CUENTA_CORRIENTE';
}

export interface Empleado {
    id: string;
    nombre: string;
    institucionId: number;
    cuentas?: CuentaBancaria[];
    createdAt?: any;
    posicion?: number;  // Posición para ordenamiento
}

export interface Institucion {
    id: number;
    nombre: string;
}
