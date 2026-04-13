import { useState } from 'react';

function AcessoBancario() {
    const [estaLogado, setEstaLogado] = useState(false);

    return (
        <>
            {estaLogado ? (
                <p>Bem-vindo ao Dashboard</p>
            ) : (
                <button onClick={() => setEstaLogado(true)}>Fazer Login</button>
            )}
        </>
    );
}

export default AcessoBancario;
