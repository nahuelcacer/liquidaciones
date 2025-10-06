'use client';
import { title } from "@/components/primitives";
import { Empleado } from "@/types/empleado";
import { getEmpleados, deleteEmpleado } from "@/services/empleadoService";
import { getInstitucionNombre } from "@/constants/instituciones";
import FiltroInstituciones from "@/components/empleados/FiltroInstituciones";
import TablaEmpleados from "@/components/empleados/TablaEmpleados";
import Link from "next/link";
import { useEffect, useState, useMemo } from "react";

export default function EmpleadosPage() {
    const [empleados, setEmpleados] = useState<Empleado[]>([]);
    const [filtroInstitucion, setFiltroInstitucion] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        cargarEmpleados();
    }, []);

    const cargarEmpleados = async () => {
        try {
            const data = await getEmpleados();

            setEmpleados(data);
        } catch (error) {
            console.error("Error al cargar empleados:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleEliminar = async (id: string) => {
        if (!confirm("¿Estás seguro de que deseas eliminar este empleado?")) {
            return;
        }

        try {
            await deleteEmpleado(id);
            setEmpleados(empleados.filter(emp => emp.id !== id));
        } catch (error) {
            console.error("Error al eliminar empleado:", error);
            alert("Error al eliminar el empleado");
        }
    };

    // Usar useMemo para optimizar el filtrado
    const empleadosFiltrados = useMemo(() => {
        if (filtroInstitucion === null) {
            return empleados;
        }
        const filtrados = empleados.filter(emp => {
            // Comparación estricta con conversión de tipo
            const coincide = Number(emp.institucionId) === Number(filtroInstitucion);
            return coincide;
        });



        return filtrados;
    }, [empleados, filtroInstitucion]);

    if (loading) {
        return (
            <div className="max-w-6xl mx-auto px-4 py-8">
                <h1 className={title()}>Empleados</h1>
                <p className="text-center py-8">Cargando empleados...</p>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className={title()}>Empleados</h1>
                <Link
                    href="/empleados/agregar"
                    className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                >
                    Agregar Empleado
                </Link>
            </div>

            {/* Filtro por institución */}
            <FiltroInstituciones
                filtroInstitucion={filtroInstitucion}
                onChange={setFiltroInstitucion}
            />

            <div className="grid gap-4">
                {empleados.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">
                        No hay empleados registrados. Haz clic en "Agregar Empleado" para comenzar.
                    </p>
                ) : (
                    <>
                        <div className="mb-4">
                            <p className="text-gray-600 dark:text-gray-400">
                                Mostrando {empleadosFiltrados.length} empleado(s)
                                {filtroInstitucion && ` - Filtrando por: ${getInstitucionNombre(filtroInstitucion)}`}
                            </p>
                        </div>

                        <TablaEmpleados
                            empleados={empleadosFiltrados}
                            onEliminar={handleEliminar}
                        />
                    </>
                )}
            </div>
        </div>
    );
}
