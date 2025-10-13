'use client';
import { Select, SelectItem } from "@heroui/select";
import { Input } from "@heroui/input";
import { INSTITUCIONES_MAP } from "@/constants/instituciones";
import { Empleado } from "@/types/empleado";

interface TablaLiquidacionesProps {
    empleados: Empleado[];
    cuentasSeleccionadas: { [empleadoId: string]: number };
    importes: { [empleadoId: string]: string };
    draggedIndex: number | null;
    onCuentaChange: (empleadoId: string, keys: any) => void;
    onImporteChange: (empleadoId: string, value: string) => void;
    onDragStart: (index: number) => void;
    onDragOver: (e: React.DragEvent) => void;
    onDrop: (index: number) => void;
}

export default function TablaLiquidaciones({
    empleados,
    cuentasSeleccionadas,
    importes,
    draggedIndex,
    onCuentaChange,
    onImporteChange,
    onDragStart,
    onDragOver,
    onDrop
}: TablaLiquidacionesProps) {
    return (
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
                    {empleados.map((empleado, index) => (
                        <tr
                            key={empleado.id}
                            className={`hover:bg-gray-50 dark:hover:bg-gray-800 cursor-move transition-opacity ${
                                draggedIndex === index ? 'opacity-50' : ''
                            }`}
                            draggable
                            onDragStart={() => onDragStart(index)}
                            onDragOver={onDragOver}
                            onDrop={() => onDrop(index)}
                        >
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                                <span className="inline-flex items-center gap-2">
                                    <span className="text-gray-400 cursor-grab active:cursor-grabbing">⋮⋮</span>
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
                                        selectedKeys={
                                            cuentasSeleccionadas[empleado.id] !== undefined
                                                ? new Set([cuentasSeleccionadas[empleado.id].toString()])
                                                : new Set()
                                        }
                                        onSelectionChange={(keys) => onCuentaChange(empleado.id, keys)}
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
                                    onChange={(e) => onImporteChange(empleado.id, e.target.value)}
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
    );
}
