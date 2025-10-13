'use client';
import { Select, SelectItem } from "@heroui/select";
import { BANCOS_PROPIOS } from "@/constants/instituciones";

interface FiltroBancoPropioSelectProps {
    filtroBanco: string | null;
    onSelectionChange: (keys: any) => void;
}

export default function FiltroBancoPropioSelect({
    filtroBanco,
    onSelectionChange
}: FiltroBancoPropioSelectProps) {
    return (
        <Select
            label="Banco Propio"
            placeholder="Selecciona un banco"
            selectedKeys={filtroBanco !== null ? new Set([filtroBanco.toString()]) : new Set()}
            onSelectionChange={onSelectionChange}
            className="max-w-xs"
        >
            {BANCOS_PROPIOS.map((banco) => (
                <SelectItem key={banco.banco.id}>{banco.banco.nombre}</SelectItem>
            ))}
        </Select>
    )
};