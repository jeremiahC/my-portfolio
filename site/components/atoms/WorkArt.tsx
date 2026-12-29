/** Line-art placeholders for the Work cards (16:9), one per kind of project. */
const art = {
  website: {
    label: "Line drawing of a laptop and a phone showing a café website",
    body: (
      <>
      <rect x="70" y="36" width="150" height="96" rx="6" className="shadow" transform="translate(6 6)"/>
      <rect x="70" y="36" width="150" height="96" rx="6" className="ink"/>
      <path d="M54 136h182l-10 10H64z" className="ink"/>
      <path d="M82 50h44M82 60h28" className="ink"/>
      <rect x="82" y="72" width="62" height="34" rx="3" className="accent"/>
      <path d="M156 76h50M156 86h40M156 96h46" className="ink"/>
      <rect x="222" y="70" width="44" height="80" rx="8" className="shadow" transform="translate(5 5)"/>
      <rect x="222" y="70" width="44" height="80" rx="8" className="ink paper"/>
      <path d="M232 86h24M232 94h16" className="ink"/>
      <rect x="232" y="104" width="24" height="14" rx="2" className="accent"/>
      <path d="M232 128h24" className="ink"/>
      </>
    ),
  },
  system: {
    label: "Line drawing of a laptop showing an inventory dashboard with a table and a bar chart",
    body: (
      <>
      <rect x="62" y="30" width="196" height="112" rx="6" className="shadow" transform="translate(6 6)"/>
      <rect x="62" y="30" width="196" height="112" rx="6" className="ink"/>
      <path d="M46 146h228l-10 10H56z" className="ink"/>
      <path d="M76 46h50" className="ink"/>
      <rect x="76" y="58" width="88" height="68" rx="3" className="ink"/>
      <path d="M76 75h88M76 92h88M76 109h88M110 58v68" className="ink"/>
      <path d="M182 126V96M200 126V80M218 126V102M236 126V70" className="ink"/>
      <path d="M236 126V70" className="accent" strokeWidth="5"/>
      <path d="M176 126h66" className="ink"/>
      </>
    ),
  },
  prototype: {
    label: "Line drawing of three phone screens showing an app prototype",
    body: (
      <>
      <rect x="70" y="34" width="52" height="104" rx="9" className="shadow" transform="translate(5 5)"/>
      <rect x="70" y="34" width="52" height="104" rx="9" className="ink paper"/>
      <path d="M82 54h28M82 64h20M82 80h28M82 90h28M82 100h16" className="ink"/>
      <rect x="134" y="26" width="52" height="104" rx="9" className="shadow" transform="translate(5 5)"/>
      <rect x="134" y="26" width="52" height="104" rx="9" className="ink paper"/>
      <circle cx="160" cy="58" r="12" className="ink"/>
      <path d="M146 82h28M150 92h20" className="ink"/>
      <rect x="146" y="104" width="28" height="12" rx="6" className="accent"/>
      <rect x="198" y="34" width="52" height="104" rx="9" className="shadow" transform="translate(5 5)"/>
      <rect x="198" y="34" width="52" height="104" rx="9" className="ink paper"/>
      <rect x="210" y="50" width="28" height="22" rx="3" className="ink"/>
      <path d="M210 84h28M210 94h22M210 104h28" className="ink"/>
      </>
    ),
  },
};

export type WorkKind = keyof typeof art;

export function WorkArt({ kind }: { kind: WorkKind }) {
  const { label, body } = art[kind];
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label={label}>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
        {body}
      </g>
    </svg>
  );
}
