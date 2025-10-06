'use client'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { getBancos } from '@/services/bancoService'
import { Bancos } from '@/types/bancos';

const BancosPage = () => {
    const [bancos, setBancos] = useState([] as Bancos[]);
    useEffect(() => {
        getBancos().then(bancos => {
            setBancos(bancos);
        });
    }, []);
    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className='text-2xl font-bold'>Bancos</h1>
                <Link
                    href="/bancos/agregar"
                    className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                >
                    Agregar Banco
                </Link>
            </div>
            <div className="grid gap-4">
                {bancos.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">
                        No hay bancos registrados. Haz clic en "Agregar Banco" para comenzar.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow">
                            <thead className="bg-gray-100 dark:bg-gray-700">
                                <tr>
                                    <th className="px-6 py-3 text-left text-sm font-semibold">Nombre</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold">Código</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                {bancos.map((banco) => (
                                    <tr

                                        key={banco.id}
                                        className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                                    >
                                        <td className="px-6 py-4 text-sm font-medium">
                                            {banco.nombre}
                                        </td>
                                        <td className="px-6 py-4 text-sm">
                                            {banco.codigo}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>    
                        </table>
                    </div>
                )}
            </div>
        </div>
    )
}

export default BancosPage