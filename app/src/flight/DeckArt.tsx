/** Illustrated travel documents for the planning deck. Decorative only. */
const ink = '#0a1640', blue = '#1550f0', orange = '#ff6a2b', paper = '#ffffff', shade = '#dbe6fb';

function Award() {
  return (
    <g>
      <g transform="rotate(-9 300 270)">
        <rect x="92" y="96" width="420" height="300" rx="14" fill="#0c3cc0" opacity=".55" transform="translate(16 22)" />
        <rect x="92" y="96" width="420" height="300" rx="14" fill={paper} />
        <rect x="112" y="116" width="380" height="260" rx="6" fill="none" stroke={blue} strokeWidth="3" />
        <path d="M112 148a32 32 0 0 0 32-32M460 116a32 32 0 0 0 32 32M492 344a32 32 0 0 0-32 32M144 376a32 32 0 0 0-32-32" fill="none" stroke={blue} strokeWidth="3" />
        <text x="302" y="192" textAnchor="middle" fill={ink} fontSize="38" fontWeight="750">Scholarship</text>
        <text x="302" y="226" textAnchor="middle" fill="#42507d" fontSize="19">Awarded to you</text>
        <path d="M182 270h240M212 298h180" stroke={shade} strokeWidth="9" strokeLinecap="round" />
      </g>
      <path d="M372 372l-30 130 44-22 34 36 22-128z" fill="#d94c12" /><path d="M446 372l30 126-44-18-32 40-16-132z" fill="#f05a1c" />
      <circle cx="410" cy="350" r="68" fill={orange} /><path d="M342 350a68 68 0 0 1 118-46A80 80 0 0 0 366 402a68 68 0 0 1-24-52z" fill="#ff8b58" />
      <circle cx="410" cy="350" r="48" fill="none" stroke="#ffd9c7" strokeWidth="4" />
      <path d="M388 351l16 16 30-33" fill="none" stroke={paper} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Passport() {
  return (
    <g>
      <g transform="rotate(10 330 280)">
        <rect x="216" y="86" width="286" height="396" rx="20" fill="#b93f0c" opacity=".5" transform="translate(18 24)" />
        <rect x="230" y="78" width="276" height="392" rx="16" fill={shade} />
        <rect x="222" y="82" width="280" height="394" rx="18" fill={paper} />
        <rect x="210" y="80" width="286" height="396" rx="20" fill={ink} />
        <path d="M210 100a20 20 0 0 1 20-20h14v396h-14a20 20 0 0 1-20-20z" fill="#1a2a66" />
        <g fill="none" stroke="#9dbcff" strokeWidth="5"><circle cx="362" cy="250" r="66" /><ellipse cx="362" cy="250" rx="28" ry="66" /><path d="M296 250h132M306 216h112M306 284h112" /></g>
        <text x="362" y="150" textAnchor="middle" fill={paper} fontSize="34" fontWeight="700">Passport</text>
        <rect x="336" y="380" width="52" height="36" rx="7" fill="none" stroke="#9dbcff" strokeWidth="5" /><circle cx="362" cy="398" r="8" fill="#9dbcff" />
      </g>
      <g transform="rotate(-16 200 360)">
        <rect x="74" y="300" width="256" height="120" rx="16" fill={paper} />
        <rect x="86" y="312" width="232" height="96" rx="9" fill="none" stroke={blue} strokeWidth="5" />
        <text x="202" y="360" textAnchor="middle" fill={blue} fontSize="32" fontWeight="800">Student visa</text>
        <text x="202" y="390" textAnchor="middle" fill={blue} fontSize="18" fontWeight="600">Ready to travel</text>
      </g>
    </g>
  );
}

function BoardingPass() {
  return (
    <g transform="rotate(-12 300 270)">
      <path d="M46 156h508v232H46z" fill="#7da7ef" opacity=".6" transform="translate(12 26)" />
      <path d="M64 146h312a16 16 0 0 0 32 0h128a18 18 0 0 1 18 18v202a18 18 0 0 1-18 18H408a16 16 0 0 0-32 0H64a18 18 0 0 1-18-18V164a18 18 0 0 1 18-18z" fill={paper} />
      <path d="M64 146h312a16 16 0 0 0 32 0h128a18 18 0 0 1 18 18v30H46v-30a18 18 0 0 1 18-18z" fill={blue} />
      <text x="70" y="180" fill={paper} fontSize="20" fontWeight="650">Boarding pass</text>
      <path d="M392 176v196" stroke="#b7cdf5" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" />
      <text x="70" y="286" fill={ink} fontSize="66" fontWeight="800">Home</text>
      <text x="70" y="352" fill="#42507d" fontSize="20">One semester away</text>
      <path d="M268 262l54-22-16 22 16 20z" fill={orange} transform="rotate(180 296 262)" />
      <text x="424" y="286" fill={ink} fontSize="42" fontWeight="800">Away</text>
      <g fill={ink}>{[0, 9, 14, 26, 32, 45, 50, 62, 74, 80, 92].map((x, i) => <rect key={x} x={424 + x} y="314" width={i % 3 ? 3 : 6} height="46" />)}</g>
    </g>
  );
}

function Statement() {
  return (
    <g>
      <g transform="rotate(7 300 300)">
        <rect x="150" y="50" width="330" height="460" rx="10" fill="#020a2b" transform="translate(16 20)" />
        <rect x="150" y="50" width="330" height="460" rx="10" fill={paper} />
        <text x="186" y="122" fill={ink} fontSize="31" fontWeight="750">Statement</text><text x="186" y="158" fill={ink} fontSize="31" fontWeight="750">of purpose</text>
        <path d="M190 204h240M190 234h220M190 264h250M190 294h150" stroke={shade} strokeWidth="11" strokeLinecap="round" />
        <path d="M190 344h230M190 374h86" stroke={blue} strokeWidth="11" strokeLinecap="round" />
      </g>
      <g transform="rotate(38 330 380)">
        <path d="M316 96h48v232h-48z" fill={orange} /><path d="M316 96h17v232h-17z" fill="#ff9365" /><path d="M316 328h48l-24 58z" fill="#ffe3d3" /><path d="M331 364h18l-9 22z" fill={ink} />
        <path d="M316 96a24 18 0 0 1 48 0v16h-48z" fill="#9dbcff" />
      </g>
    </g>
  );
}

function Budget() {
  const rows: [string, number, string][] = [['Tuition', 300, blue], ['Housing', 220, orange], ['Living', 160, ink], ['Travel', 90, '#7fb0ff']];
  return (
    <g transform="rotate(6 300 260)">
      <path d="M128 56h344v420l-29-22-28 22-29-22-29 22-28-22-29 22-29-22-28 22-29-22-29 22-28-22-29 22z" fill="#3f78dc" opacity=".55" transform="translate(16 22)" />
      <path d="M128 56h344v420l-29-22-28 22-29-22-29 22-28-22-29 22-29-22-28 22-29-22-29 22-28-22-29 22z" fill={paper} />
      <text x="162" y="118" fill={ink} fontSize="32" fontWeight="750">Year one</text>
      {rows.map(([name, w, fill], i) => (
        <g key={name}><text x="162" y={170 + i * 68} fill="#42507d" fontSize="19" fontWeight="550">{name}</text><rect x="162" y={180 + i * 68} width="276" height="20" rx="10" fill="#edf3ff" /><rect x="162" y={180 + i * 68} width={w * 0.9} height="20" rx="10" fill={fill} /></g>
      ))}
    </g>
  );
}

function Conversation() {
  return (
    <g>
      <g transform="rotate(-5 260 180)">
        <path d="M84 70h330a34 34 0 0 1 34 34v86a34 34 0 0 1-34 34H172l-54 48 6-48H84a34 34 0 0 1-34-34v-86a34 34 0 0 1 34-34z" fill={paper} />
        <text x="86" y="136" fill={ink} fontSize="28" fontWeight="650">What do you wish you</text><text x="86" y="172" fill={ink} fontSize="28" fontWeight="650">knew before moving?</text>
      </g>
      <g transform="rotate(4 350 380)">
        <path d="M206 296h318a34 34 0 0 1 34 34v116a34 34 0 0 1-34 34h-38l8 46-58-46H206a34 34 0 0 1-34-34V330a34 34 0 0 1 34-34z" fill={blue} />
        <text x="210" y="360" fill={paper} fontSize="28" fontWeight="650">Start housing early.</text><text x="210" y="398" fill={paper} fontSize="28" fontWeight="650">And pack a proper</text><text x="210" y="436" fill={paper} fontSize="28" fontWeight="650">winter coat.</text>
      </g>
    </g>
  );
}

const art = { award: Award, passport: Passport, pass: BoardingPass, statement: Statement, budget: Budget, chat: Conversation };

export default function DeckArt({ kind }: { kind: keyof typeof art }) {
  const Art = art[kind];
  return <svg className="fl-art" viewBox="0 0 600 540" aria-hidden="true"><Art /></svg>;
}
