'use client';
import { title } from "@/components/primitives";
import { Input } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { addEmpleado } from "@/services/empleadoService";
import { INSTITUCIONES } from "@/constants/instituciones";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AgregarEmpleadoPage() {
    const [empleado, setEmpleado] = useState({ nombre: "", institucionId: 0 });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmpleado({ ...empleado, nombre: e.target.value });
        setError(""); // Limpiar error al escribir
    };

    const handleSelectChange = (keys: any) => {
        const keysArray = Array.from(keys);
        if (keysArray.length === 0) return;
        
        const selectedKey = keysArray[0] as string;
        const institucionId = parseInt(selectedKey, 10);
        
        console.log("🏢 Institución seleccionada ID:", institucionId);
        setEmpleado({ ...empleado, institucionId });
        setError(""); // Limpiar error al seleccionar
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        
        // Validaciones
        if (!empleado.nombre.trim()) {
            setError("El nombre es requerido");
            return;
        }
        
        if (empleado.institucionId === 0) {
            setError("Debes seleccionar una institución");
            return;
        }

        setLoading(true);
        
        try {
            await addEmpleado(empleado);
            
            // Limpiar formulario
            setEmpleado({ nombre: "", institucionId: 0 });
            
            // Redirigir a la lista
            router.push("/empleados");
        } catch (e) {
            console.error("❌ Error al agregar empleado:", e);
            setError("Error al agregar el empleado. Por favor intenta de nuevo.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <h1 className={title()}>Agregar empleados</h1>
            <p className="mb-6 text-gray-600 dark:text-gray-400">
                Completa el formulario para agregar un nuevo empleado.
            </p>

            {error && (
                <div className="mb-4 p-4 bg-red-100 dark:bg-red-900/20 border border-red-400 text-red-700 dark:text-red-400 rounded-lg">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="mb-6 gap-4 flex flex-col">
                    <Input 
                        label="Nombre del empleado"
                        placeholder="Ingresa el nombre completo" 
                        onChange={handleInputChange}
                        value={empleado.nombre}
                        disabled={loading}
                        isRequired
                    />

                    <Select 
                        label="Institución"
                        onSelectionChange={handleSelectChange}
                        placeholder="Selecciona una institución"
                        selectedKeys={empleado.institucionId > 0 ? new Set([empleado.institucionId.toString()]) : new Set()}
                        disabled={loading}
                        isRequired
                    >
                        {INSTITUCIONES.map((institucion) => (
                            <SelectItem key={institucion.id.toString()}>
                                {institucion.nombre}
                            </SelectItem>
                        ))}
                    </Select>
                </div>

                <div className="flex gap-3">
                    <button 
                        className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Guardando..." : "Agregar Empleado"}
                    </button>
                    
                    <button
                        type="button"
                        onClick={() => router.push("/empleados")}
                        className="bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-6 py-2 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-600 transition-colors"
                        disabled={loading}
                    >
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    );
}
