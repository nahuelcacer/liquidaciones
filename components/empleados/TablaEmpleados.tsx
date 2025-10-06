'use client';
import { Empleado } from "@/types/empleado";
import { getInstitucionNombre } from "@/constants/instituciones";
import { useRouter } from "next/navigation";

interface TablaEmpleadosProps {
    empleados: Empleado[];
    onEliminar?: (id: string) => void;
}

export default function TablaEmpleados({ empleados, onEliminar }: TablaEmpleadosProps) {
    const router = useRouter();

    if (empleados.length === 0) {
        return (
            <p className="text-center text-gray-500 py-8">
                No hay empleados para mostrar.
            </p>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow">
                <thead className="bg-gray-100 dark:bg-gray-700">
                    <tr>
                        <th className="px-6 py-3 text-left text-sm font-semibold">Nombre</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold">Institución</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold">Acciones</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {empleados.map((empleado) => (
                        <tr 
                            key={empleado.id} 
                            className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                        >
                            <td className="px-6 py-4 text-sm font-medium">
                                {empleado.nombre}
                            </td>
                            <td className="px-6 py-4 text-sm">
                                {getInstitucionNombre(empleado.institucionId)}
                            </td>
                            <td className="px-6 py-4 text-sm">
                                <div className="flex gap-2">
                                    <button 
                                        className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                                        aria-label={`Ver detalles de ${empleado.nombre}`}
                                        onClick={() => router.push(`/empleados/${empleado.id}`)}
                                    >
                                        Ver
                                    </button>
                                    <button 
                                        className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 transition-colors"
                                        aria-label={`Editar ${empleado.nombre}`}
                                        onClick={() => router.push(`/empleados/${empleado.id}/editar`)}
                                    >
                                        Editar
                                    </button>
                                    {onEliminar && (
                                        <button 
                                            onClick={() => onEliminar(empleado.id)}
                                            className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 transition-colors"
                                            aria-label={`Eliminar ${empleado.nombre}`}
                                        >
                                            Eliminar
                                        </button>
                                    )}
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
