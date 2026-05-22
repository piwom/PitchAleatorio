// App — router + tweaks
const { useState: useStateApp, useEffect: useEffectApp } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "default",
  "showStudentReveal": true
}/*EDITMODE-END*/;

function App() {
  const params = new URLSearchParams(window.location.search);
  const teamId = params.get('equipo');
  const initialView = params.get('view') || 'admin';

  const [view, setView] = useStateApp(initialView); // admin | board
  const [teams, setTeams] = useStateApp(() => {
    const saved = localStorage.getItem('pitchTeams');
    return saved ? JSON.parse(saved) : {};
  });
  const [tweaks, setTweak] = window.useTweaks
    ? window.useTweaks(TWEAK_DEFAULTS)
    : [TWEAK_DEFAULTS, () => {}];

  useEffectApp(() => {
    localStorage.setItem('pitchTeams', JSON.stringify(teams));
  }, [teams]);

  // Apply palette theme to body
  useEffectApp(() => {
    document.body.classList.remove('theme-default', 'theme-neon', 'theme-retro', 'theme-classroom');
    if (tweaks.palette && tweaks.palette !== 'default') {
      document.body.classList.add('theme-' + tweaks.palette);
    }
  }, [tweaks.palette]);

  // STUDENT VIEW
  if (teamId) {
    return (
      <>
        <window.MobileView teamId={teamId} skipReveal={!tweaks.showStudentReveal} />
        <TweaksPanelMounted tweaks={tweaks} setTweak={setTweak} />
      </>
    );
  }

  // BOARD VIEW
  if (view === 'board') {
    return (
      <>
        <window.BoardView teams={teams} onBack={() => setView('admin')} />
        <TweaksPanelMounted tweaks={tweaks} setTweak={setTweak} />
      </>
    );
  }

  // ADMIN VIEW (default)
  return (
    <>
      <window.AdminView
        teams={teams}
        setTeams={setTeams}
        onResetAll={() => { setTeams({}); localStorage.removeItem('pitchTeams'); }}
        onGoBoard={() => setView('board')}
      />
      <TweaksPanelMounted tweaks={tweaks} setTweak={setTweak} />
    </>
  );
}

function TweaksPanelMounted({ tweaks, setTweak }) {
  const TweaksPanel = window.TweaksPanel;
  const TweakSection = window.TweakSection;
  const TweakRadio = window.TweakRadio;
  const TweakToggle = window.TweakToggle;
  const TweakButton = window.TweakButton;
  if (!TweaksPanel) return null;

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Paleta" />
      <TweakRadio
        label="Tema"
        value={tweaks.palette}
        onChange={(v) => setTweak('palette', v)}
        options={[
          { value: 'default', label: 'Default' },
          { value: 'neon', label: 'Neon' },
          { value: 'retro', label: 'Retro' },
          { value: 'classroom', label: 'Aula' },
        ]}
      />
      <TweakSection label="Flujo del alumno" />
      <TweakToggle
        label="Mostrar gate 'Revelar'"
        value={tweaks.showStudentReveal}
        onChange={(v) => setTweak('showStudentReveal', v)}
      />
      <TweakSection label="Atajos" />
      <div style={{ fontSize: 11, opacity: 0.7, lineHeight: 1.6 }}>
        ← → en el board para cambiar equipo<br/>
        ESC vuelve al admin<br/>
        ?equipo=N en la URL = vista alumno
      </div>
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
