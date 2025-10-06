'use client';
import { CuentaBancaria } from "@/types/empleado";
import { Bancos } from "@/types/bancos";
import { getBancos } from "@/services/bancoService";
import { Input } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { useState, useEffect } from "react";

interface GestionCuentasProps {
    cuentas: CuentaBancaria[];
    onAgregar: (cuenta: CuentaBancaria) => void;
    onEliminar: (index: number) => void;
    readonly?: boolean;
}

const TIPOS_CUENTA = [
    { key: "01", label: "Caja de Ahorro" },
    { key: "02", label: "Cuenta Corriente" }
];

export default function GestionCuentas({ cuentas, onAgregar, onEliminar, readonly = false }: GestionCuentasProps) {
    const [bancos, setBancos] = useState<Bancos[]>([]);
    const [loadingBancos, setLoadingBancos] = useState(true);
    const [nuevaCuenta, setNuevaCuenta] = useState<CuentaBancaria>({
        cbu: "",
        banco: "",
        codigoBanco: "",
        cuenta: "",
        tipo: "CAJA_AHORRO"
    });
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    useEffect(() => {
        cargarBancos();
    }, []);

    const cargarBancos = async () => {
        try {
            const data = await getBancos();
            setBancos(data);
        } catch (error) {
            console.error("Error al cargar bancos:", error);
        } finally {
            setLoadingBancos(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setNuevaCuenta({ ...nuevaCuenta, [e.target.name]: e.target.value });
    };

    const handleBancoChange = (keys: any) => {
        const keysArray = Array.from(keys);
        if (keysArray.length > 0) {
            const bancoId = keysArray[0] as string;
            const bancoSeleccionado = bancos.find(b => b.id === bancoId);
            if (bancoSeleccionado) {
                setNuevaCuenta({ 
                    ...nuevaCuenta, 
                    banco: bancoSeleccionado.nombre,
                    codigoBanco: bancoSeleccionado.codigo
                });
            }
        }
    };

    const handleTipoChange = (keys: any) => {
        const keysArray = Array.from(keys);
        if (keysArray.length > 0) {
            const tipo = keysArray[0] as 'CAJA_AHORRO' | 'CUENTA_CORRIENTE';
            setNuevaCuenta({ ...nuevaCuenta, tipo });
        }
    };

    const handleAgregar = () => {
        if (nuevaCuenta.cbu.trim() && nuevaCuenta.banco.trim() && nuevaCuenta.cuenta.trim()) {
            onAgregar(nuevaCuenta);
            setNuevaCuenta({
                cbu: "",
                banco: "",
                codigoBanco: "",
                cuenta: "",
                tipo: "CAJA_AHORRO"
            });
            setMostrarFormulario(false);
        }
    };

    const formatearTipo = (tipo: string) => {
        return tipo === "CAJA_AHORRO" ? "Caja de Ahorro" : "Cuenta Corriente";
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Cuentas Bancarias</h3>
                {!readonly && !mostrarFormulario && (
                    <button
                        onClick={() => setMostrarFormulario(true)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                        + Agregar Cuenta
                    </button>
                )}
            </div>

            {/* Formulario para agregar cuenta */}
            {!readonly && mostrarFormulario && (
                <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                    <h4 className="text-md font-semibold mb-4">Nueva Cuenta Bancaria</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="CBU"
                            name="cbu"
                            value={nuevaCuenta.cbu}
                            onChange={handleChange}
                            placeholder="Ingresa el CBU (22 dígitos)"
                            maxLength={22}
                            isRequired
                        />
                        <Select
                            label="Banco"
                            placeholder={loadingBancos ? "Cargando bancos..." : "Selecciona un banco"}
                            selectedKeys={nuevaCuenta.banco ? new Set([bancos.find(b => b.nombre === nuevaCuenta.banco)?.id || ""]) : new Set()}
                            onSelectionChange={handleBancoChange}
                            isDisabled={loadingBancos}
                            isRequired
                        >
                            {bancos.map((banco) => (
                                <SelectItem key={banco.id}>
                                    {banco.nombre}
                                </SelectItem>
                            ))}
                        </Select>
                        <Input
                            label="Número de Cuenta"
                            name="cuenta"
                            value={nuevaCuenta.cuenta}
                            onChange={handleChange}
                            placeholder="Número de cuenta"
                            isRequired
                        />
                        <Select
                            label="Tipo de Cuenta"
                            selectedKeys={new Set([nuevaCuenta.tipo])}
                            onSelectionChange={handleTipoChange}
                            isRequired
                        >
                            {TIPOS_CUENTA.map((tipo) => (
                                <SelectItem key={tipo.key}>
                                    {tipo.label}
                                </SelectItem>
                            ))}
                        </Select>
                    </div>
                    <div className="flex gap-2 mt-4">
                        <button
                            onClick={handleAgregar}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                            Agregar
                        </button>
                        <button
                            onClick={() => {
                                setMostrarFormulario(false);
                                setNuevaCuenta({
                                    cbu: "",
                                    banco: "",
                                    codigoBanco: "",
                                    cuenta: "",
                                    tipo: "CAJA_AHORRO"
                                });
                            }}
                            className="bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-600 transition-colors"
                        >
                            Cancelar
                        </button>
                    </div>
                </div>
            )}

            {/* Lista de cuentas */}
            {cuentas.length === 0 ? (
                <p className="text-gray-500 text-center py-4">
                    No hay cuentas bancarias registradas.
                </p>
            ) : (
                <div className="space-y-3">
                    {cuentas.map((cuenta, index) => (
                        <div
                            key={index}
                            className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm"
                        >
                            <div className="flex justify-between items-start">
                                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Banco</p>
                                        <p className="font-semibold">
                                            {cuenta.banco}
                                            {cuenta.codigoBanco && (
                                                <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                                                    (Código: {cuenta.codigoBanco})
                                                </span>
                                            )}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Tipo</p>
                                        <p className="font-semibold">{formatearTipo(cuenta.tipo)}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">CBU</p>
                                        <p className="font-mono text-sm">{cuenta.cbu}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Cuenta</p>
                                        <p className="font-mono text-sm">{cuenta.cuenta}</p>
                                    </div>
                                </div>
                                {!readonly && (
                                    <button
                                        onClick={() => onEliminar(index)}
                                        className="ml-4 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 transition-colors"
                                        aria-label="Eliminar cuenta"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
