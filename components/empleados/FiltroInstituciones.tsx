'use client';
import { Select, SelectItem } from "@heroui/select";
import { INSTITUCIONES } from "@/constants/instituciones";

interface FiltroInstitucionesProps {
    filtroInstitucion: number | null;
    onChange: (institucionId: number | null) => void;
}

export default function FiltroInstituciones({ filtroInstitucion, onChange }: FiltroInstitucionesProps) {
    const handleSelectionChange = (keys: any) => {

        const keysArray = Array.from(keys);

        // Si no hay selección o está vacío
        if (keysArray.length === 0) {
            onChange(null);
            return;
        }

        const selectedKey = keysArray[0] as string;

        if (selectedKey === "todos" || selectedKey === "0") {
            onChange(null);
        } else {
            const institucionId = parseInt(selectedKey, 10);
            onChange(institucionId);
        }
    };

    const selectedKeys = filtroInstitucion !== null
        ? new Set([filtroInstitucion.toString()])
        : new Set<string>();

    const items = [
        { id: "todos", nombre: "Todas las instituciones" },
        ...INSTITUCIONES.map(inst => ({ id: inst.id.toString(), nombre: inst.nombre }))
    ];

    return (
        <div className="mb-6 flex gap-4 items-end">
            <Select
                label="Filtrar por institución"
                placeholder="Selecciona una institución"
                className="max-w-xs"
                onSelectionChange={handleSelectionChange}
                selectedKeys={selectedKeys}
                aria-label="Filtrar empleados por institución"
            >
                {items.map((item) => (
                    <SelectItem key={item.id}>
                        {item.nombre}
                    </SelectItem>
                ))}
            </Select>

            {filtroInstitucion !== null && (
                <button
                    onClick={() => onChange(null)}
                    className="text-sm px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                    aria-label="Limpiar filtro"
                >
                    Limpiar filtro
                </button>
            )}
        </div>
    );
}
