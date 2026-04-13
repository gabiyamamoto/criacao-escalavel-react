import { useState } from 'react';

function Disjuntor() {
    const [ligado, setLigado] = useState(false);

    return (
        <div>
            <h2>{ligado ? 'Sistema ON' : 'Sistema OFF'}</h2>

            <button onClick={() => setLigado(!ligado)}>
                {ligado ? 'Desligar' : 'Ligar'}
            </button>
        </div>
    );
}

export default Disjuntor;
