// SlotMachine — brutalist slot reel animation
const { useState, useEffect, useRef } = React;

function SlotReel({ items, target, spin, duration = 2400, height = 88, big = false, cellPad = 14 }) {
  const [sequence, setSequence] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (!spin || !target) {
      // static — just show target
      setSequence(null);
      setAnimating(false);
      setSettled(false);
      return;
    }
    // Build long random sequence ending with target
    const N = 22;
    const seq = [];
    let last = null;
    for (let i = 0; i < N; i++) {
      let pick;
      do {
        pick = items[Math.floor(Math.random() * items.length)];
      } while (pick === last);
      last = pick;
      seq.push(pick);
    }
    seq.push(target);
    setSequence(seq);
    setSettled(false);

    const r1 = requestAnimationFrame(() => {
      const r2 = requestAnimationFrame(() => setAnimating(true));
    });

    const t = setTimeout(() => {
      setSettled(true);
    }, duration + 50);

    return () => {
      clearTimeout(t);
    };
  }, [spin, target]);

  // STATIC: no spin — just show the target
  if (!spin || !sequence) {
    return (
      <div className={`slot ${big ? 'tall' : ''}`} style={{ height }}>
        <div className="slot-track">
          <div className="slot-cell" style={{ height, top: 0, paddingLeft: cellPad, paddingRight: cellPad }}>
            {target || '—'}
          </div>
        </div>
      </div>
    );
  }

  const offset = animating ? sequence.length - 1 : 0;
  return (
    <div className={`slot ${big ? 'tall' : ''} ${animating && !settled ? 'spinning' : ''} ${settled ? 'settled' : ''}`} style={{ height }}>
      <div
        className="slot-track"
        style={{
          transform: `translateY(-${offset * height}px)`,
          transition: animating ? `transform ${duration}ms cubic-bezier(.15, .55, .15, 1)` : 'none'
        }}
      >
        {sequence.map((item, i) => (
          <div key={i} className="slot-cell" style={{ height, top: i * height, paddingLeft: cellPad, paddingRight: cellPad }}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

window.SlotReel = SlotReel;
