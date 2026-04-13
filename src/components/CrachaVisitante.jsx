function CrachaVisitante({ nome, acesso }) {
    return (
        <div style={{padding: "10px", border: "2px solid black", borderRadius: "20px"}}>
            <h1>{nome}</h1>
            <p>Nível de acesso: {acesso}</p>
        </div>
    )
}

export default CrachaVisitante;
