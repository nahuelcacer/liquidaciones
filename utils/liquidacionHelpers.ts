import { Empleado } from "@/types/empleado";
import { INSTITUCIONES_MAP } from "@/constants/instituciones";

interface LiquidacionData {
    nombre: string;
    institucion: string;
    cuenta: {
        cbu: string;
        banco: string;
        codigoBanco: string;
        numeroCuenta: string;
        tipo: string;
    } | null;
    importe: number;
}

export function prepararDatosLiquidacion(
    empleados: Empleado[],
    cuentasSeleccionadas: { [empleadoId: string]: number },
    importes: { [empleadoId: string]: string }
): LiquidacionData[] {
    return empleados
        .filter(empleado => {
            const tieneCuenta = cuentasSeleccionadas[empleado.id] !== undefined;
            const tieneImporte = importes[empleado.id] && parseFloat(importes[empleado.id]) > 0;
            return tieneCuenta && tieneImporte;
        })
        .map(empleado => {
            const cuentaIndex = cuentasSeleccionadas[empleado.id];
            const cuentaSeleccionada = empleado.cuentas?.[cuentaIndex];

            return {
                nombre: empleado.nombre,
                institucion: INSTITUCIONES_MAP[empleado.institucionId],
                cuenta: cuentaSeleccionada ? {
                    cbu: cuentaSeleccionada.cbu,
                    banco: cuentaSeleccionada.banco,
                    codigoBanco: cuentaSeleccionada.codigoBanco,
                    numeroCuenta: cuentaSeleccionada.cuenta,
                    tipo: cuentaSeleccionada.tipo
                } : null,
                importe: parseFloat(importes[empleado.id])
            };
        });
}

export function validarDatosLiquidacion(datos: LiquidacionData[]): boolean {
    return datos.length > 0;
}
