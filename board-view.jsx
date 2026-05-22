// BoardView — projector / big screen mode
const { useState: useStateB, useEffect: useEffectB } = React;

function BoardView({ teams, onBack }) {
  const teamIds = Object.keys(teams);
  const [selected, setSelected] = useStateB(teamIds[0] || null);
  const [spinKey, setSpinKey] = useStateB(0);
  const [spinning, setSpinning] = useStateB(false);
  const [mode, setMode] = useStateB('qr'); // 'qr' | 'reveal'

  useEffectB(() => {
    if (mode === 'reveal' && selected && teams[selected]) {
      // trigger slot animation on team change / entering reveal
      setSpinning(false);
      const t1 = setTimeout(() => {
        setSpinKey(k => k + 1);
        setSpinning(true);
      }, 50);
      return () => clearTimeout(t1);
    }
  }, [selected, mode]);

  // When changing team, default back to QR mode
  useEffectB(() => {
    setMode('qr');
  }, [selected]);

  // Keyboard navigation
  useEffectB(() => {
    const onKey = (e) => {
      if (!teamIds.length) return;
      const idx = teamIds.indexOf(selected);
      if (e.key === 'ArrowRight') {
        const next = teamIds[(idx + 1) % teamIds.length];
        setSelected(next);
      } else if (e.key === 'ArrowLeft') {
        const prev = teamIds[(idx - 1 + teamIds.length) % teamIds.length];
        setSelected(prev);
      } else if (e.key === ' ' || e.key === 'Enter') {
        // toggle mode
        e.preventDefault();
        setMode(m => m === 'qr' ? 'reveal' : 'qr');
      } else if (e.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, teamIds]);

  const team = selected ? teams[selected] : null;
  const SlotReel = window.SlotReel;

  return (
    <div className="board">
      <div className="topbar" style={{ marginBottom: 18 }}>
        <div className="brand">
          <div className="brand-mark">★</div>
          <div className="brand-name">Pitch Aleatorio</div>
        </div>
        <span className="crumb">/ board</span>
        <div className="spacer"></div>
        <button className="btn btn-ghost btn-sm" onClick={onBack}>← volver al admin</button>
      </div>

      {/* Team selector buttons */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 22, alignItems: 'center' }}>
        {teamIds.map(tid => (
          <button
            key={tid}
            className={`btn btn-sm ${selected === tid ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setSelected(tid)}
          >
            Equipo {tid}
          </button>
        ))}
        <div style={{ flex: 1 }}></div>
        {/* Mode toggle */}
        <div style={{ display: 'inline-flex', border: '3px solid var(--ink)', boxShadow: '4px 4px 0 var(--ink)' }}>
          <button
            className="btn btn-sm"
            style={{
              border: 'none', boxShadow: 'none',
              background: mode === 'qr' ? 'var(--ink)' : 'var(--paper)',
              color: mode === 'qr' ? 'var(--paper)' : 'var(--ink)'
            }}
            onClick={() => setMode('qr')}
            disabled={!team}
          >▣ QR</button>
          <button
            className="btn btn-sm"
            style={{
              border: 'none', boxShadow: 'none',
              borderLeft: '3px solid var(--ink)',
              background: mode === 'reveal' ? 'var(--ink)' : 'var(--paper)',
              color: mode === 'reveal' ? 'var(--paper)' : 'var(--ink)'
            }}
            onClick={() => setMode('reveal')}
            disabled={!team}
          >🎲 Combinación</button>
        </div>
      </div>

      {team ? (
        mode === 'qr' ? (
          <BoardQRSlide teamId={selected} totalTeams={teamIds.length} team={team} />
        ) : (
        <>
          <div className="board-team-header">
            <div className="team-number">
              <span className="equipo-word">// EQUIPO</span>
              {String(selected).padStart(2, '0')}
            </div>
            <div className="right-info">
              <div>{teamIds.length} equipos en la clase</div>
              <div style={{ marginTop: 6 }}>← → cambiar · ESPACIO QR ⇄ combinación · ESC salir</div>
              {team.swapUsed && (
                <div style={{ marginTop: 10 }}>
                  <span className="stamp" style={{ fontSize: 14, padding: '8px 14px', background: 'var(--c-producto)' }}>cambio usado</span>
                </div>
              )}
            </div>
          </div>

          <div className="board-items">
            <BoardItem
              kind="producto"
              label="Producto / Servicio"
              badge="A"
              value={team.producto}
              items={window.PRODUCTOS}
              spin={spinning}
              spinKey={spinKey}
              duration={1700}
            />
            <BoardItem
              kind="publico"
              label="Público objetivo"
              badge="B"
              value={team.publico}
              items={window.PUBLICOS}
              spin={spinning}
              spinKey={spinKey}
              duration={2300}
            />
            <BoardItem
              kind="formato"
              label="Formato audiovisual"
              badge="C"
              value={team.formato}
              items={window.FORMATOS}
              spin={spinning}
              spinKey={spinKey}
              duration={2900}
            />
          </div>

          <div className="board-footer">
            <span>// {window.CONSIGNA_META.prep} para preparar · pitch de {window.CONSIGNA_META.pitch}</span>
            <span>★ tirando los dados / generando combinación</span>
          </div>
        </>
        )
      ) : (
        <div className="panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <h2 style={{ fontSize: 48, marginBottom: 16 }}>Generá equipos primero</h2>
          <p style={{ color: 'var(--muted)' }}>Volvé al admin y dale a "Generar equipos".</p>
          <button className="btn btn-primary" onClick={onBack} style={{ marginTop: 22 }}>← volver al admin</button>
        </div>
      )}
    </div>
  );
}

function BoardItem({ kind, label, badge, value, items, spin, spinKey, duration }) {
  const SlotReel = window.SlotReel;
  return (
    <div className={`board-item ${kind}`}>
      <div className="b-label">
        <span className="badge">{badge}</span>
        <span>{label}</span>
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end' }}>
        <div style={{ width: '100%' }}>
          <SlotReel
            key={spinKey + '-' + kind}
            items={items}
            target={value}
            spin={spin}
            duration={duration}
            height={typeof window !== 'undefined' && window.innerWidth > 1200 ? 180 : 130}
            big
            cellPad={20}
          />
        </div>
      </div>
    </div>
  );
}

window.BoardView = BoardView;

function BoardQRSlide({ teamId, totalTeams, team }) {
  const qrRef = React.useRef(null);
  const url = `${window.location.origin}${window.location.pathname}?equipo=${teamId}`;

  useEffectB(() => {
    if (!qrRef.current) return;
    qrRef.current.innerHTML = '';
    // Big QR for projector
    new QRCode(qrRef.current, {
      text: url,
      width: 460,
      height: 460,
      colorDark: '#111111',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M
    });
  }, [teamId]);

  return (
    <div className="board-qr">
      <div className="board-qr-left">
        <div className="kicker mono">// SU TURNO</div>
        <div className="board-team-number">
          <span className="equipo-word">EQUIPO</span>
          {String(teamId).padStart(2, '0')}
        </div>

        <div className="qr-call">
          <div className="qr-call-step">
            <span className="num">1</span>
            <span>Sacá el celu</span>
          </div>
          <div className="qr-call-step">
            <span className="num">2</span>
            <span>Escaneá <strong>este QR</strong></span>
          </div>
          <div className="qr-call-step">
            <span className="num">3</span>
            <span>Mirá tu combinación</span>
          </div>
        </div>

        <div className="board-qr-meta mono">
          <span>{totalTeams} equipos · {String(teamId).padStart(2,'0')} / {String(totalTeams).padStart(2,'0')}</span>
          {team.swapUsed && <span style={{ color: 'var(--c-publico)' }}>● cambio usado</span>}
        </div>
      </div>

      <div className="board-qr-right">
        <div className="qr-frame-big">
          <div ref={qrRef}></div>
        </div>
        <div className="qr-arrow mono">↑ escaneá acá ↑</div>
      </div>
    </div>
  );
}

window.BoardQRSlide = BoardQRSlide;
