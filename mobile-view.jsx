// MobileView — what students see when they scan their QR
const { useState: useStateM, useEffect: useEffectM } = React;

function MobileView({ teamId, skipReveal = false }) {
  const [team, setTeam] = useStateM(null);
  const [loading, setLoading] = useStateM(true);
  const [revealed, setRevealed] = useStateM(skipReveal);
  const [spinKey, setSpinKey] = useStateM(0);

  const loadTeam = () => {
    const saved = localStorage.getItem('pitchTeams');
    if (saved) {
      const teams = JSON.parse(saved);
      if (teams[teamId]) {
        setTeam(teams[teamId]);
        if (teams[teamId].revealed || skipReveal) setRevealed(true);
      }
    }
    setLoading(false);
  };

  useEffectM(() => {
    loadTeam();
    // Light polling so swaps reflect across tabs
    const interval = setInterval(loadTeam, 1500);
    return () => clearInterval(interval);
  }, [teamId]);

  const revealNow = () => {
    setRevealed(true);
    setSpinKey(k => k + 1);
    // persist that this team has seen its reveal
    const saved = localStorage.getItem('pitchTeams');
    if (saved) {
      const teams = JSON.parse(saved);
      if (teams[teamId]) {
        teams[teamId].revealed = true;
        localStorage.setItem('pitchTeams', JSON.stringify(teams));
      }
    }
  };

  const handleSwap = (type) => {
    if (!team || team.swapUsed) return;
    const map = { producto: 'el producto', publico: 'el público', formato: 'el formato' };
    if (!confirm(`¿Cambiar ${map[type]}? Es tu único cambio — no hay vuelta atrás.`)) return;
    const saved = localStorage.getItem('pitchTeams');
    if (!saved) return;
    const teams = JSON.parse(saved);
    const curr = teams[teamId];
    let newValue;
    if (type === 'producto') {
      newValue = window.getRandomItem(window.PRODUCTOS, [curr.producto]);
      curr.producto = newValue;
    } else if (type === 'publico') {
      newValue = window.getRandomItem(window.PUBLICOS, [curr.publico]);
      curr.publico = newValue;
    } else if (type === 'formato') {
      newValue = window.getRandomItem(window.FORMATOS, [curr.formato]);
      curr.formato = newValue;
    }
    curr.swapUsed = true;
    localStorage.setItem('pitchTeams', JSON.stringify(teams));
    setTeam({ ...curr });
    // mini re-spin for the swapped category
    setSpinKey(k => k + 1);
  };

  if (loading) {
    return (
      <div className="mobile">
        <div className="loading">
          <div className="mono" style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 10, letterSpacing: '0.1em' }}>// CARGANDO</div>
          <div style={{ fontSize: 32, fontFamily: 'Bricolage Grotesque', fontWeight: 800 }}>
            buscando equipo<span className="blinker"></span>
          </div>
        </div>
      </div>
    );
  }

  if (!team) {
    return (
      <div className="mobile">
        <div className="topbar" style={{ marginBottom: 28 }}>
          <div className="brand">
            <div className="brand-mark">★</div>
            <div className="brand-name">Pitch</div>
          </div>
        </div>
        <div className="panel" style={{ textAlign: 'center', padding: '40px 24px' }}>
          <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 10, letterSpacing: '0.1em' }}>// 404 EQUIPO</div>
          <h2 style={{ fontSize: 32, marginBottom: 12 }}>Este QR no está asignado</h2>
          <p style={{ color: 'var(--muted)' }}>Pedile a tu profe que genere los equipos.</p>
        </div>
      </div>
    );
  }

  const SlotReel = window.SlotReel;

  return (
    <div className="mobile">
      <div className="mobile-header">
        <div className="team-tag">EQ. {String(teamId).padStart(2, '0')}</div>
        <div className="right">
          PITCH ALEATORIO<br />
          {window.CONSIGNA_META.prep} prep · {window.CONSIGNA_META.pitch} pitch
        </div>
      </div>

      {!revealed ? (
        <RevealGate onReveal={revealNow} />
      ) : (
        <>
          <h1>Tu combinación.</h1>

          <div className="items-grid">
            <MobileItem
              kind="producto"
              label="Producto / Servicio"
              badge="A"
              value={team.producto}
              items={window.PRODUCTOS}
              spinKey={spinKey + '-prod'}
              duration={1500}
              canSwap={!team.swapUsed}
              onSwap={() => handleSwap('producto')}
            />
            <MobileItem
              kind="publico"
              label="Público objetivo"
              badge="B"
              value={team.publico}
              items={window.PUBLICOS}
              spinKey={spinKey + '-pub'}
              duration={2100}
              canSwap={!team.swapUsed}
              onSwap={() => handleSwap('publico')}
            />
            <MobileItem
              kind="formato"
              label="Formato audiovisual"
              badge="C"
              value={team.formato}
              items={window.FORMATOS}
              spinKey={spinKey + '-fmt'}
              duration={2700}
              canSwap={!team.swapUsed}
              onSwap={() => handleSwap('formato')}
            />
          </div>

          <div className="consigna">
            <h3>La consigna</h3>
            <div className="meta-row">
              <div className="pill">
                <span className="k">prep</span>
                <span className="v">{window.CONSIGNA_META.prep}</span>
              </div>
              <div className="pill">
                <span className="k">pitch</span>
                <span className="v">{window.CONSIGNA_META.pitch}</span>
              </div>
              <div className="pill">
                <span className="k">cambios</span>
                <span className="v">{team.swapUsed ? '0' : '1'}</span>
              </div>
            </div>
            <ol>
              {window.CONSIGNA_LINES.map((line, i) => <li key={i}>{line}</li>)}
            </ol>
          </div>

          {!team.swapUsed ? (
            <div className="notice">
              <span className="ico">!</span>
              <span>Si la combinación es <strong>imposible</strong>, podés cambiar UNA opción. Tocá <strong>cambiar</strong> en la tarjeta. Una vez que cambies algo, no hay vuelta atrás.</span>
            </div>
          ) : (
            <div className="notice used">
              <span className="ico">✓</span>
              <span>Ya usaste tu cambio. Esta es la combinación <strong>final</strong>. A pitchear.</span>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function MobileItem({ kind, label, badge, value, items, spinKey, duration, canSwap, onSwap }) {
  const SlotReel = window.SlotReel;
  return (
    <div className={`item-card ${kind}`}>
      <div className="item-label">
        <span style={{ fontSize: 12 }}>{label}</span>
        <span className="item-index">{badge}</span>
      </div>
      <SlotReel
        key={spinKey}
        items={items}
        target={value}
        spin={true}
        duration={duration}
        height={80}
        cellPad={14}
      />
      {canSwap && (
        <button className="swap-btn" onClick={onSwap}>
          🔄 Cambiar
        </button>
      )}
    </div>
  );
}

function RevealGate({ onReveal }) {
  return (
    <div style={{ textAlign: 'center', padding: '40px 8px' }}>
      <div className="mono" style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 14, letterSpacing: '0.12em' }}>
        // LISTOS?
      </div>
      <h1 style={{ fontSize: 48, marginBottom: 18, letterSpacing: '-0.03em' }}>
        Tirá los dados.
      </h1>
      <p style={{ fontSize: 16, color: 'var(--muted)', marginBottom: 28, maxWidth: '32ch', margin: '0 auto 28px' }}>
        Cuando todos los equipos estén listos, tocá el botón. Aparecen <strong>3 cartas</strong>.
      </p>
      <button className="btn btn-primary" onClick={onReveal} style={{ fontSize: 22, padding: '18px 32px' }}>
        ★ Revelar combinación
      </button>
      <div style={{ marginTop: 32, display: 'flex', justifyContent: 'center', gap: 12 }}>
        <Sticker color="var(--c-producto)" label="A · PROD" rot={-6} />
        <Sticker color="var(--c-publico)" label="B · PÚB" rot={4} />
        <Sticker color="var(--c-formato)" label="C · FRMT" rot={-3} />
      </div>
    </div>
  );
}

function Sticker({ color, label, rot }) {
  return (
    <div style={{
      background: color,
      border: '3px solid var(--ink)',
      padding: '8px 12px',
      fontFamily: 'JetBrains Mono',
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '0.06em',
      transform: `rotate(${rot}deg)`,
      boxShadow: '3px 3px 0 var(--ink)',
      color: color === 'var(--c-producto)' ? 'var(--ink)' : 'var(--paper)'
    }}>{label}</div>
  );
}

window.MobileView = MobileView;
