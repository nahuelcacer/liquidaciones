'use client'
import { addBancos } from '@/services/bancoService';
import { Input } from '@heroui/input'
import { useState } from 'react'

const page = () => {
    const [banco, setBanco] = useState({ nombre: '', codigo: '' });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setBanco(prevState => ({ ...prevState, [name]: value }));
    };

    return (
        <div>
            <Input label="Nombre del Banco" placeholder="Ingrese el nombre del banco" className="mb-4 w-full max-w-md" name="nombre" value={banco.nombre} onChange={handleInputChange} />
            <Input label="Código del Banco" placeholder="Ingrese el código del banco" className="mb-4 w-full max-w-md" name="codigo" value={banco.codigo} onChange={handleInputChange} />
            <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors" onClick={() => { addBancos(banco) }}>
                Agregar Banco
            </button>
        </div>
    )
}

export default page