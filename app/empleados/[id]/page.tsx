'use client';
import { getEmpleadoById, agregarCuentaEmpleado, eliminarCuentaEmpleado } from "@/services/empleadoService";
import { Empleado, CuentaBancaria } from "@/types/empleado";
import { getInstitucionNombre } from "@/constants/instituciones";
import { title } from "@/components/primitives";
import GestionCuentas from "@/components/empleados/GestionCuentas";
import Link from "next/link";
import { useEffect, useState } from "react";
import { use } from "react";

export default function EmpleadoDetallePage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = use(params);
    const [empleado, setEmpleado] = useState<Empleado | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        cargarEmpleado();
    }, [id]);

    const cargarEmpleado = async () => {
        try {
            const data = await getEmpleadoById(id);
            if (data) {
                setEmpleado(data);
            } else {
                setError("Empleado no encontrado");
            }
        } catch (err) {
            console.error("Error al cargar empleado:", err);
            setError("Error al cargar el empleado");
        } finally {
            setLoading(false);
        }
    };

    const handleAgregarCuenta = async (cuenta: CuentaBancaria) => {
        try {
            await agregarCuentaEmpleado(id, cuenta);
            // Recargar empleado para mostrar la nueva cuenta
            await cargarEmpleado();
        } catch (error) {
            console.error("Error al agregar cuenta:", error);
            alert("Error al agregar la cuenta bancaria");
        }
    };

    const handleEliminarCuenta = async (index: number) => {
        if (!confirm("¿Estás seguro de que deseas eliminar esta cuenta bancaria?")) {
            return;
        }

        try {
            await eliminarCuentaEmpleado(id, index);
            // Recargar empleado para reflejar los cambios
            await cargarEmpleado();
        } catch (error) {
            console.error("Error al eliminar cuenta:", error);
            alert("Error al eliminar la cuenta bancaria");
        }
    };

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-8">
                <h1 className={title()}>Cargando...</h1>
            </div>
        );
    }

    if (error || !empleado) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-8">
                <h1 className={title()}>Error</h1>
                <p className="text-red-500 mt-4">{error || "Empleado no encontrado"}</p>
                <Link 
                    href="/empleados" 
                    className="mt-4 inline-block text-blue-600 hover:text-blue-800"
                >
                    ← Volver a la lista
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="mb-6">
                <Link 
                    href="/empleados" 
                    className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                >
                    ← Volver a la lista
                </Link>
            </div>

            <h1 className={title()}>Detalles del Empleado</h1>

            <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <div className="space-y-4">
                    <div>
                        <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                            ID
                        </label>
                        <p className="text-lg mt-1">{empleado.id}</p>
                    </div>

                    <div>
                        <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                            Nombre
                        </label>
                        <p className="text-lg mt-1">{empleado.nombre}</p>
                    </div>

                    <div>
                        <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                            Institución
                        </label>
                        <p className="text-lg mt-1">{getInstitucionNombre(empleado.institucionId)}</p>
                    </div>

                    {empleado.createdAt && (
                        <div>
                            <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                                Fecha de creación
                            </label>
                            <p className="text-lg mt-1">
                                {new Date(empleado.createdAt.seconds * 1000).toLocaleDateString('es-ES', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}
                            </p>
                        </div>
                    )}
                </div>

                <div className="mt-8 flex gap-3">
                    <Link
                        href={`/empleados/${id}/editar`}
                        className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                    >
                        Editar
                    </Link>
                    <Link
                        href="/empleados"
                        className="bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-6 py-2 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-600 transition-colors"
                    >
                        Volver
                    </Link>
                </div>
            </div>

            {/* Gestión de Cuentas Bancarias */}
            <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <GestionCuentas
                    cuentas={empleado.cuentas || []}
                    onAgregar={handleAgregarCuenta}
                    onEliminar={handleEliminarCuenta}
                />
            </div>
        </div>
    );
}