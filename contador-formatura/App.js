function App() {
  const [tempoRestante, setTempoRestante] = React.useState({
    dias: 0,
    horas: 0,
    minutos: 0,
    segundos: 0,
    acabou: false,
  });

  React.useEffect(() => {
    const dataFormatura = new Date("2025-12-15T00:00:00").getTime();

    const atualizarTempo = () => {
      const agora = new Date().getTime();
      const diferenca = dataFormatura - agora;

      if (diferenca <= 0) {
        setTempoRestante({ dias: 0, horas: 0, minutos: 0, segundos: 0, acabou: true });
        return;
      }

      const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
      const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
      const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);

      setTempoRestante({ dias, horas, minutos, segundos, acabou: false });
    };

    atualizarTempo(); // executa imediatamente
    const intervalo = setInterval(atualizarTempo, 1000); // atualiza a cada segundo

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="container">
      <h1>🎓 Contagem Regressiva para a Formatura 🎓</h1>

      {!tempoRestante.acabou ? (
        <div className="contador">
          <div className="bloco">
            <span className="numero">{tempoRestante.dias}</span>
            <span className="rotulo">dias</span>
          </div>
          <div className="bloco">
            <span className="numero">{tempoRestante.horas}</span>
            <span className="rotulo">horas</span>
          </div>
          <div className="bloco">
            <span className="numero">{tempoRestante.minutos}</span>
            <span className="rotulo">min</span>
          </div>
          <div className="bloco">
            <span className="numero">{tempoRestante.segundos}</span>
            <span className="rotulo">seg</span>
          </div>
        </div>
      ) : (
        <div className="mensagem-final">
          <h2>🎉 Parabéns, chegou o grande dia da formatura! 🎉</h2>
          <p>Adeus IF e viva a liberdade!</p>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
