'use client';
import React, { useMemo, useCallback } from 'react';
import { Button } from '@heroui/button';
import { INSTITUCIONES_MAP } from '@/constants/instituciones';
import { LiquidacionesProvider, useLiquidaciones } from '@/contexts/LiquidacionesContext';
import { createTxt } from '@/utils/createTxt';
import { prepararDatosLiquidacion, validarDatosLiquidacion } from '@/utils/liquidacionHelpers';
import TablaLiquidaciones from '@/components/liquidaciones/TablaLiquidaciones';
import FiltroInstitucionSelect from '@/components/liquidaciones/FiltroInstitucionSelect';
import { Select, SelectItem } from '@heroui/select';
import FiltroBancoPropioSelect from '@/components/liquidaciones/FiltroBancoPropio';

function LiquidacionesContent() {
    const {
        empleados,
        filtroInstitucion,
        filtroBancoPropio,
        setFiltroBancoPropio,
        loading,
        cuentasSeleccionadas,
        importes,
        draggedIndex,
        setFiltroInstitucion,
        setCuentaSeleccionada,
        setImporte,
        reordenarEmpleados,
        setDraggedIndex
    } = useLiquidaciones();

    // Handlers memoizados para mejor performance
    const handleSelectionChange = useCallback((keys: any) => {
        const keysArray = Array.from(keys);
        if (keysArray.length === 0) {
            setFiltroInstitucion(null);
            return;
        }
        const selectedKey = keysArray[0] as string;
        setFiltroInstitucion(Number(selectedKey));
    }, [setFiltroInstitucion]);

    const handleCuentaChange = useCallback((empleadoId: string, keys: any) => {
        const keysArray = Array.from(keys);
        if (keysArray.length === 0) {
            setCuentaSeleccionada(empleadoId, null);
            return;
        }
        const selectedIndex = Number(keysArray[0]);
        setCuentaSeleccionada(empleadoId, selectedIndex);
    }, [setCuentaSeleccionada]);

    const handleImporteChange = useCallback((empleadoId: string, value: string) => {
        setImporte(empleadoId, value);
    }, [setImporte]);

    const handleDragStart = useCallback((index: number) => {
        setDraggedIndex(index);
    }, [setDraggedIndex]);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
    }, []);

    const handleDrop = useCallback(async (dropIndex: number) => {
        if (draggedIndex === null || draggedIndex === dropIndex) {
            setDraggedIndex(null);
            return;
        }
        await reordenarEmpleados(draggedIndex, dropIndex);
        setDraggedIndex(null);
    }, [draggedIndex, reordenarEmpleados, setDraggedIndex]);

    // Empleados filtrados y ordenados
    const empleadosFiltrados = useMemo(() => {
        let filtered = empleados;
        if (filtroInstitucion !== null) {
            filtered = empleados.filter(emp => Number(emp.institucionId) === Number(filtroInstitucion));
        }
        return filtered.sort((a, b) => (a.posicion || 0) - (b.posicion || 0));
    }, [empleados, filtroInstitucion]);

    const handleLiquidar = useCallback(() => {
        const liquidacionesData = prepararDatosLiquidacion(
            empleadosFiltrados,
            cuentasSeleccionadas,
            importes
        );

        if (!validarDatosLiquidacion(liquidacionesData)) {
            alert('No hay empleados con cuenta e importe seleccionados para liquidar');
            return;
        }

        createTxt(liquidacionesData, 'liquidaciones.txt');
    }, [empleadosFiltrados, cuentasSeleccionadas, importes]);

    return (
        <div>
            <div className="mb-6">
                <h1 className='text-2xl font-bold'>Liquidaciones</h1>
                <p className='mt-4 text-gray-600 dark:text-gray-400'>
                    Aquí podrás gestionar las liquidaciones de los empleados.
                </p>
            </div>

            <div className='mt-8'>
                <FiltroInstitucionSelect
                    filtroInstitucion={filtroInstitucion}
                    onSelectionChange={handleSelectionChange}
                />
                <FiltroBancoPropioSelect filtroBanco={filtroBancoPropio} onSelectionChange={setFiltroBancoPropio} />
                {loading ? (
                    <div className="mt-8 text-center">
                        <p className="text-gray-500 dark:text-gray-400">Cargando empleados...</p>
                    </div>
                ) : (
                    <div className="mt-8">
                        <h2 className="text-xl font-semibold mb-4">
                            Empleados {filtroInstitucion !== null && `de ${INSTITUCIONES_MAP[filtroInstitucion]}`}
                        </h2>

                        {empleadosFiltrados.length === 0 ? (
                            <p className="text-gray-500">No hay empleados para mostrar.</p>
                        ) : (
                            <>
                                <TablaLiquidaciones
                                    empleados={empleadosFiltrados}
                                    cuentasSeleccionadas={cuentasSeleccionadas}
                                    importes={importes}
                                    draggedIndex={draggedIndex}
                                    onCuentaChange={handleCuentaChange}
                                    onImporteChange={handleImporteChange}
                                    onDragStart={handleDragStart}
                                    onDragOver={handleDragOver}
                                    onDrop={handleDrop}
                                />
                                <div className="mt-6 flex justify-end">
                                    <Button
                                        color="primary"
                                        size="lg"
                                        onPress={handleLiquidar}
                                    >
                                        Generar Liquidación
                                    </Button>
                                </div>
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function Page() {
    return (
        <LiquidacionesProvider>
            <LiquidacionesContent />
        </LiquidacionesProvider>
    );
}