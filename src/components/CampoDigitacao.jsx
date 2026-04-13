import { useState } from 'react';

function CampoDigitacao() {
    const [termo, setTermo] = useState('');

    return (
        <>
            <h1>{termo}</h1>
            <input type="text" value={termo} onChange={(event) => setTermo(event.target.value)} />
        </>
    );
}

export default CampoDigitacao;
