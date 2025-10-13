'use client';
import { Select, SelectItem } from "@heroui/select";
import { INSTITUCIONES_MAP } from "@/constants/instituciones";

interface FiltroInstitucionSelectProps {
    filtroInstitucion: number | null;
    onSelectionChange: (keys: any) => void;
}

export default function FiltroInstitucionSelect({
    filtroInstitucion,
    onSelectionChange
}: FiltroInstitucionSelectProps) {
    return (
        <Select
            label="Institución"
            placeholder="Selecciona una institución"
            selectedKeys={filtroInstitucion !== null ? new Set([filtroInstitucion.toString()]) : new Set()}
            onSelectionChange={onSelectionChange}
            className="max-w-xs"
        >
            {Object.entries(INSTITUCIONES_MAP).map(([key, value]) => (
                <SelectItem key={key}>{value}</SelectItem>
            ))}
        </Select>
    );
}
