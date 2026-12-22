import './Welcome.css';

// Tela de entrada leve: aparece só na primeira visita (quem chega pelo
// link compartilhado), explica o que é o app e some pra sempre depois
// do "Começar". Quem já tem progresso nunca vê.
export default function Welcome({ onStart }) {
  return (
    <div className="welcome">
      <div className="welcome-badge">PostgreSQL Quest</div>
      <h1>Aprenda PostgreSQL fazendo, não só lendo.</h1>
      <p>
        Seções com lições curtas e exercícios que rodam de verdade no
        navegador — você escreve SQL, o banco responde na hora.
      </p>
      <ul className="welcome-points">
        <li>Do SELECT básico a JOINs, integridade e consultas avançadas</li>
        <li>Minicursos no Descobrir, como Segurança com SQL</li>
        <li>Progresso salvo no aparelho, sem cadastro pra começar</li>
      </ul>
      <button className="btn btn-primary btn-block" onClick={onStart}>
        Começar a trilha
      </button>
    </div>
  );
}
