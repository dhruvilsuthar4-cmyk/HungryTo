import React from 'react';

const W = 600;
const H = 260;
const LEFT = 20;
const BOTTOM = 210;
const TOP = 30;

const box = {
  border: '1px solid var(--line)',
  borderRadius: 16,
  padding: 16,
  margin: '18px 0',
  background: '#fff'
};

export function Graph({ title, data, type = 'column', format = v => v }) {
  const max = Math.max(1, ...data.map(([, v]) => v));
  const step = (W - LEFT * 2) / Math.max(1, data.length);
  const x = i => LEFT + step * i + step / 2;
  const y = v => BOTTOM - (v / max) * (BOTTOM - TOP);
  const short = label => (label.length > 11 ? `${label.slice(0, 10)}…` : label);

  return (
    <div style={box}>
      <h4 style={{ fontSize: 22, marginBottom: 8 }}>{title}</h4>

      {!data.length ? (
        <p className="muted">No data yet.</p>
      ) : (
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={title}>
          {[0, 0.5, 1].map(n => (
            <line
              key={n}
              x1={LEFT}
              x2={W - LEFT}
              y1={y(max * n)}
              y2={y(max * n)}
              stroke="#e8e8e8"
            />
          ))}

          {type === 'line' && (
            <polyline
              points={data.map(([, v], i) => `${x(i)},${y(v)}`).join(' ')}
              fill="none"
              stroke="#FF6A13"
              strokeWidth="3"
            />
          )}

          {data.map(([label, value], i) => (
            <g key={label}>
              <title>{`${label}: ${format(value)}`}</title>
              {type === 'line' ? (
                <circle cx={x(i)} cy={y(value)} r="5" fill="#0B0B0B" />
              ) : (
                <rect
                  x={x(i) - Math.min(step * 0.6, 56) / 2}
                  y={y(value)}
                  width={Math.min(step * 0.6, 56)}
                  height={BOTTOM - y(value)}
                  rx="6"
                  fill="#FF6A13"
                />
              )}
              <text x={x(i)} y={y(value) - 10} textAnchor="middle" fontSize="12" fontWeight="700">
                {format(value)}
              </text>
              <text x={x(i)} y={BOTTOM + 22} textAnchor="middle" fontSize="11" fill="#6E6E6E">
                {short(label)}
              </text>
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}