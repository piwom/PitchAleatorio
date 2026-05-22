// BoardView — projector / big screen mode
const { useState: useStateB, useEffect: useEffectB } = React;

function BoardView({ teams, onBack }) {
  const teamIds = Object.keys(teams);
  const [selected, setSelected] = useStateB(teamIds[0] || null);
  const [spinKey, setSpinKey] = useStateB(0);
  const [spinning, setSpinning] = useStateB(false);
  const [revealed, setRevealed] = useStateB(false);

  // Reset revealed when changing team
  useEffectB(() => {
    setRevealed(false);
    setSpinning(false);
  }, [selected]);

  const handleReveal = () => {
    setRevealed(true);
    setSpinning(false);
    const t1 = setTimeout(() => {
      setSpinKey(k => k + 1);
      setSpinning(true);
    }, 50);
  };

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
        {team && !revealed && (
          <button className="btn btn-primary" onClick={handleReveal} style={{ fontSize: 18, padding: '14px 28px' }}>
            🎲 Revelar combinación
          </button>
        )}
      </div>

      {team ? (
        !revealed ? (
          <div className="panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', minHeight: '60vh' }}>
            <div className="team-number" style={{ fontSize: 120, marginBottom: 20 }}>
              <span className="equipo-word" style={{ fontSize: 14 }}>// EQUIPO</span>
              {String(selected).padStart(2, '0')}
            </div>
            <p style={{ fontSize: 24, color: 'var(--muted)', marginBottom: 32 }}>
              Presioná <strong>"Revelar combinación"</strong> cuando estén listos
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ background: 'var(--c-producto)', width: 60, height: 60, border: '4px solid var(--ink)' }}></div>
              <div style={{ background: 'var(--c-publico)', width: 60, height: 60, border: '4px solid var(--ink)' }}></div>
              <div style={{ background: 'var(--c-formato)', width: 60, height: 60, border: '4px solid var(--ink)' }}></div>
            </div>
          </div>
        ) : (
        <>
          <div className="board-team-header">
            <div className="team-number">
              <span className="equipo-word">// EQUIPO</span>
              {String(selected).padStart(2, '0')}
            </div>
            <div className="right-info">
              <div>{teamIds.length} equipos en la clase</div>
              <div style={{ marginTop: 6 }}>← → cambiar equipo · ESC volver al admin</div>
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
