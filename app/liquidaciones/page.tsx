'use client';
import { INSTITUCIONES_MAP } from '@/constants/instituciones'
import { Select, SelectItem } from "@heroui/select"
import { Input } from "@heroui/input"
import React, { useMemo } from 'react'
import { LiquidacionesProvider, useLiquidaciones } from '@/contexts/LiquidacionesContext'

function LiquidacionesContent() {
    const {
        empleados,
        filtroInstitucion,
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

    const handleSelectionChange = (keys: any) => {
        const keysArray = Array.from(keys);
        
        if (keysArray.length === 0) {
            setFiltroInstitucion(null);
            return;
        }

        const selectedKey = keysArray[0] as string;
        setFiltroInstitucion(Number(selectedKey));
    };

    const empleadosFiltrados = useMemo(() => {
        let filtered = empleados;
        if (filtroInstitucion !== null) {
            filtered = empleados.filter(emp => Number(emp.institucionId) === Number(filtroInstitucion));
        }
        // Ordenar por posición
        return filtered.sort((a, b) => (a.posicion || 0) - (b.posicion || 0));
    }, [empleados, filtroInstitucion]);

    const handleCuentaChange = (empleadoId: string, keys: any) => {
        const keysArray = Array.from(keys);
        if (keysArray.length === 0) {
            setCuentaSeleccionada(empleadoId, null);
            return;
        }
        const selectedIndex = Number(keysArray[0]);
        setCuentaSeleccionada(empleadoId, selectedIndex);
    };

    const handleImporteChange = (empleadoId: string, value: string) => {
        setImporte(empleadoId, value);
    };

    const handleDragStart = (index: number) => {
        setDraggedIndex(index);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDrop = async (dropIndex: number) => {
        if (draggedIndex === null || draggedIndex === dropIndex) {
            setDraggedIndex(null);
            return;
        }

        await reordenarEmpleados(draggedIndex, dropIndex);
        setDraggedIndex(null);
    };

    return (
        <div>
            <h1 className='text-2xl font-bold'>Liquidaciones</h1>
            <p className='mt-4 text-gray-600 dark:text-gray-400'>Aquí podrás gestionar las liquidaciones de los empleados.</p>
            
            <div className='mt-8'>    
                <Select 
                    label="Institución" 
                    placeholder="Selecciona una institución"
                    selectedKeys={filtroInstitucion !== null ? new Set([filtroInstitucion.toString()]) : new Set()}
                    onSelectionChange={handleSelectionChange}
                    className="max-w-xs"
                >
                    {Object.entries(INSTITUCIONES_MAP).map(([key, value]) => (
                       <SelectItem key={key}>{value}</SelectItem>
                    ))}
                </Select>

                {loading ? (
                    <div className="mt-8 text-center">
                        <p>Cargando empleados...</p>
                    </div>
                ) : (
                    <div className="mt-8">
                        <h2 className="text-xl font-semibold mb-4">
                            Empleados {filtroInstitucion !== null && `de ${INSTITUCIONES_MAP[filtroInstitucion]}`}
                        </h2>
                        
                        {empleadosFiltrados.length === 0 ? (
                            <p className="text-gray-500">No hay empleados para mostrar.</p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead className="bg-gray-50 dark:bg-gray-800">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Nombre
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Institución
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Cuenta Bancaria
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Importe
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                                        {empleadosFiltrados.map((empleado, index) => (
                                            <tr 
                                                key={empleado.id} 
                                                className={`hover:bg-gray-50 dark:hover:bg-gray-800 cursor-move ${draggedIndex === index ? 'opacity-50' : ''}`}
                                                draggable
                                                onDragStart={() => handleDragStart(index)}
                                                onDragOver={handleDragOver}
                                                onDrop={() => handleDrop(index)}
                                            >
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                                                    <span className="inline-flex items-center gap-2">
                                                        <span className="text-gray-400">⋮⋮</span>
                                                        {empleado.nombre}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                                    {INSTITUCIONES_MAP[empleado.institucionId]}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    {empleado.cuentas && empleado.cuentas.length > 0 ? (
                                                        <Select 
                                                            placeholder="Selecciona cuenta"
                                                            className="w-64"
                                                            size="sm"
                                                            selectedKeys={cuentasSeleccionadas[empleado.id] !== undefined 
                                                                ? new Set([cuentasSeleccionadas[empleado.id].toString()]) 
                                                                : new Set()}
                                                            onSelectionChange={(keys) => handleCuentaChange(empleado.id, keys)}
                                                        >
                                                            {empleado.cuentas.map((cuenta, index) => (
                                                                <SelectItem key={index}>
                                                                    {cuenta.banco}
                                                                </SelectItem>
                                                            ))}
                                                        </Select>
                                                    ) : (
                                                        <span className="text-gray-400 text-sm">Sin cuentas</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <Input
                                                        type="number"
                                                        placeholder="0.00"
                                                        className="w-32"
                                                        size="sm"
                                                        value={importes[empleado.id] || ''}
                                                        onChange={(e) => handleImporteChange(empleado.id, e.target.value)}
                                                        startContent={
                                                            <div className="pointer-events-none flex items-center">
                                                                <span className="text-default-400 text-small">$</span>
                                                            </div>
                                                        }
                                                    />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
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