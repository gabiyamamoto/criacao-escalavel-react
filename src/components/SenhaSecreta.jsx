import { useState } from 'react';

function SenhaSecreta() {
    const [senha, setSenha] = useState('');

    const acessoLiberado = senha === 'REACT123';

    return (
        <>
            <input type="text"
                value={senha}
                onChange={(event) => setSenha(event.target.value)} />

            <p style={{ color: acessoLiberado ? 'green' : 'red' }}>
                {acessoLiberado ? "Acesso Concedido" : "Acesso Negado!"}
            </p>
        </>
    )
}

export default SenhaSecreta;
