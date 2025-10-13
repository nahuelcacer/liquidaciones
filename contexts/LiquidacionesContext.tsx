'use client';
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Empleado } from '@/types/empleado';
import { getEmpleados, updatePosicionEmpleado } from '@/services/empleadoService';

interface LiquidacionesContextType {
    empleados: Empleado[];
    filtroInstitucion: number | null;
    filtroBancoPropio: number | null;
    setFiltroBancoPropio: (institucionId: number | null) => void;
    loading: boolean;
    cuentasSeleccionadas: { [empleadoId: string]: number };
    importes: { [empleadoId: string]: string };
    draggedIndex: number | null;
    setFiltroInstitucion: (institucionId: number | null) => void;
    setCuentaSeleccionada: (empleadoId: string, cuentaIndex: number | null) => void;
    setImporte: (empleadoId: string, importe: string) => void;
    reordenarEmpleados: (fromIndex: number, toIndex: number) => Promise<void>;
    cargarEmpleados: () => Promise<void>;
    setDraggedIndex: (index: number | null) => void;
}

const LiquidacionesContext = createContext<LiquidacionesContextType | undefined>(undefined);

export function LiquidacionesProvider({ children }: { children: ReactNode }) {
    const [empleados, setEmpleados] = useState<Empleado[]>([]);
    const [filtroInstitucion, setFiltroInstitucion] = useState<number | null>(null);
    const [filtroBancoPropio, setFiltroBancoPropio] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);
    const [cuentasSeleccionadas, setCuentasSeleccionadas] = useState<{ [empleadoId: string]: number }>({});
    const [importes, setImportes] = useState<{ [empleadoId: string]: string }>({});
    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

    useEffect(() => {
        cargarEmpleados();
    }, []);

    const cargarEmpleados = async () => {
        try {
            setLoading(true);
            const data = await getEmpleados();
            setEmpleados(data);

            // Seleccionar la primera cuenta por defecto para cada empleado
            const cuentasDefault: { [empleadoId: string]: number } = {};
            data.forEach(empleado => {
                if (empleado.cuentas && empleado.cuentas.length > 0) {
                    cuentasDefault[empleado.id] = 0;
                }
            });
            setCuentasSeleccionadas(cuentasDefault);
        } catch (error) {
            console.error("Error al cargar empleados:", error);
        } finally {
            setLoading(false);
        }
    };

    const setCuentaSeleccionada = (empleadoId: string, cuentaIndex: number | null) => {
        if (cuentaIndex === null) {
            const newCuentas = { ...cuentasSeleccionadas };
            delete newCuentas[empleadoId];
            setCuentasSeleccionadas(newCuentas);
        } else {
            setCuentasSeleccionadas({
                ...cuentasSeleccionadas,
                [empleadoId]: cuentaIndex
            });
        }
    };

    const setImporte = (empleadoId: string, importe: string) => {
        setImportes({
            ...importes,
            [empleadoId]: importe
        });
    };

    const reordenarEmpleados = async (fromIndex: number, toIndex: number) => {
        if (fromIndex === toIndex) return;

        // Filtrar empleados según institución
        let empleadosFiltrados = empleados;
        if (filtroInstitucion !== null) {
            empleadosFiltrados = empleados.filter(emp => Number(emp.institucionId) === Number(filtroInstitucion));
        }
        empleadosFiltrados = empleadosFiltrados.sort((a, b) => (a.posicion || 0) - (b.posicion || 0));

        const newEmpleados = [...empleadosFiltrados];
        const [draggedItem] = newEmpleados.splice(fromIndex, 1);
        newEmpleados.splice(toIndex, 0, draggedItem);

        // Actualizar posiciones
        const updatedEmpleados = newEmpleados.map((emp, index) => ({
            ...emp,
            posicion: index
        }));

        // Actualizar estado local
        const allEmpleados = empleados.map(emp => {
            const updated = updatedEmpleados.find(u => u.id === emp.id);
            return updated || emp;
        });
        setEmpleados(allEmpleados);

        // Actualizar en Firebase
        try {
            await Promise.all(
                updatedEmpleados.map((emp, index) =>
                    updatePosicionEmpleado(emp.id, index)
                )
            );
            console.log("✅ Posiciones actualizadas en Firebase");
        } catch (error) {
            console.error("❌ Error al actualizar posiciones:", error);
        }
    };

    return (
        <LiquidacionesContext.Provider
            value={{
                empleados,
                filtroInstitucion,
                filtroBancoPropio,
                loading,
                cuentasSeleccionadas,
                importes,
                draggedIndex,
                setFiltroBancoPropio,
                setFiltroInstitucion,
                setCuentaSeleccionada,
                setImporte,
                reordenarEmpleados,
                cargarEmpleados,
                setDraggedIndex
            }}
        >
            {children}
        </LiquidacionesContext.Provider>
    );
}

export function useLiquidaciones() {
    const context = useContext(LiquidacionesContext);
    if (context === undefined) {
        throw new Error('useLiquidaciones debe ser usado dentro de LiquidacionesProvider');
    }
    return context;
}
