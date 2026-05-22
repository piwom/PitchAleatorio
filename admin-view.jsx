// AdminView — setup teams, generate QRs, navigate
const { useState: useStateA, useEffect: useEffectA, useRef: useRefA } = React;

function AdminView({ teams, setTeams, onResetAll, onGoBoard }) {
  const [numTeams, setNumTeams] = useStateA(Math.max(Object.keys(teams).length || 5, 3));
  const [revealed, setRevealed] = useStateA(true); // show team values vs QR-only

  const generate = () => {
    const newTeams = {};
    for (let i = 1; i <= numTeams; i++) {
      newTeams[i] = window.generateTeamData();
    }
    setTeams(newTeams);
  };

  const reset = () => {
    if (confirm('¿Resetear todos los equipos? Se borran las combinaciones actuales.')) {
      onResetAll();
    }
  };

  const teamIds = Object.keys(teams);

  const getTeamUrl = (teamId) => {
    return `${window.location.origin}${window.location.pathname}?equipo=${teamId}`;
  };

  // Render QRs into divs
  useEffectA(() => {
    teamIds.forEach(teamId => {
      const qrDiv = document.getElementById(`qr-${teamId}`);
      if (qrDiv && qrDiv.innerHTML === '') {
        new QRCode(qrDiv, {
          text: getTeamUrl(teamId),
          width: 150,
          height: 150,
          colorDark: '#111111',
          colorLight: '#ffffff',
          correctLevel: QRCode.CorrectLevel.M
        });
      }
    });
  }, [teams]);

  return (
    <div className="container">
      <div className="topbar">
        <div className="brand">
          <div className="brand-mark">★</div>
          <div className="brand-name">Pitch Aleatorio</div>
        </div>
        <span className="crumb">/ admin</span>
        <div className="spacer"></div>
        <span className="meta-mono">v1 · clase en vivo</span>
      </div>

      <div className="hero">
        <div>
          <div className="kicker">Panel docente <span className="accent-dot"></span> Generá y proyectá</div>
          <h1>Tirá los <span className="underline-thick">dados</span>.<br/>Que los pitches salgan solos.</h1>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 6 }}>
            {window.PRODUCTOS.length} · {window.PUBLICOS.length} · {window.FORMATOS.length}
          </div>
          <div className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>
            PRODUCTOS · PÚBLICOS · FORMATOS
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <span className="step">1</span>
          <h2>Cuántos equipos</h2>
        </div>
        <div className="row">
          <select className="select" value={numTeams} onChange={(e) => setNumTeams(Number(e.target.value))}>
            {[1,2,3,4,5,6,7,8].map(n => (
              <option key={n} value={n}>{n} equipo{n > 1 ? 's' : ''}</option>
            ))}
          </select>
          <button className="btn btn-primary" onClick={generate}>
            🎲 Generar equipos
          </button>
          {teamIds.length > 0 && (
            <>
              <button className="btn btn-blue" onClick={onGoBoard}>
                ▸ Ir al board (proyector)
              </button>
              <button className="btn btn-danger" onClick={reset}>
                Resetear todo
              </button>
            </>
          )}
        </div>
      </div>

      {teamIds.length > 0 && (
        <div className="panel">
          <div className="panel-header">
            <span className="step">2</span>
            <h2>Códigos QR</h2>
            <div className="spacer"></div>
            <button className="btn btn-ghost btn-sm" onClick={() => setRevealed(!revealed)}>
              {revealed ? '👁 Ocultar combinaciones' : '👁 Mostrar combinaciones'}
            </button>
          </div>
          <p className="mono" style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 22, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Cada equipo escanea su QR · La combinación aparece cuando entran
          </p>

          <div className="qr-grid">
            {teamIds.map(teamId => {
              const t = teams[teamId];
              return (
                <div key={teamId} className="qr-card">
                  <div className="team-tag">Equipo {teamId}</div>
                  <div className="qr-frame">
                    <div id={`qr-${teamId}`}></div>
                  </div>
                  {revealed && t && (
                    <div style={{ fontSize: 11, textAlign: 'left', width: '100%', display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <PreviewRow color="var(--c-producto)" label="PROD" value={t.producto} />
                      <PreviewRow color="var(--c-publico)" label="PÚB"  value={t.publico} />
                      <PreviewRow color="var(--c-formato)" label="FRMT" value={t.formato} />
                    </div>
                  )}
                  <a href={getTeamUrl(teamId)} target="_blank" rel="noopener" className="btn btn-ghost btn-sm" style={{ marginTop: 'auto' }}>
                    Abrir link ↗
                  </a>
                  {t?.swapUsed && (
                    <span className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>● cambio usado</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {teamIds.length === 0 && (
        <div className="panel" style={{ textAlign: 'center', padding: '60px 28px' }}>
          <div className="mono" style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 12, letterSpacing: '0.1em' }}>
            // VACÍO
          </div>
          <h2 style={{ fontSize: 36, marginBottom: 12 }}>Nada generado todavía</h2>
          <p style={{ color: 'var(--muted)', maxWidth: '40ch', margin: '0 auto' }}>
            Elegí cuántos equipos hay en clase y dale al botón. Aparecen los QRs y la combinación de cada equipo.
          </p>
        </div>
      )}
    </div>
  );
}

function PreviewRow({ color, label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ width: 10, height: 10, background: color, border: '1.5px solid var(--ink)', flexShrink: 0 }}></span>
      <span className="mono" style={{ fontSize: 10, color: 'var(--muted)', width: 36, flexShrink: 0 }}>{label}</span>
      <span style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 700, fontSize: 12, lineHeight: 1.2, textWrap: 'balance' }}>{value}</span>
    </div>
  );
}

window.AdminView = AdminView;
