/**
 * Placeholder screens for the selected work, built from tokens only.
 * Replace with real 16:10 screenshots (client data blurred) when ready.
 */

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="screen" aria-hidden="true">
      <div className="screen__bar">
        <i />
        <i />
        <i />
      </div>
      <div className="screen__body">{children}</div>
    </div>
  );
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const times = ["9:00", "11:00", "1:00", "3:00"];
const cells = [
  ["c1", "", "c2", "c1", "c3"],
  ["", "c3", "c1", "", "c2"],
  ["c2", "c1", "", "c3", "c1"],
  ["c1", "", "c1", "c2", ""],
];

export function BookingMock() {
  return (
    <Frame>
      <p className="screen__title">Studio bookings · This week</p>
      <div className="cal">
        <small />
        {days.map((d) => (
          <small key={d}>{d}</small>
        ))}
        {times.map((t, r) => [
          <small key={t}>{t}</small>,
          ...cells[r].map((c, i) => <span key={`${t}-${i}`} className={c} />),
        ])}
      </div>
    </Frame>
  );
}

const people = [
  { a: "80%", b: "60%", s: "Approved" },
  { a: "65%", b: "75%", s: "Pending" },
  { a: "90%", b: "50%", s: "Approved" },
];

export function HrMock() {
  return (
    <Frame>
      <p className="screen__title">Team · Leave requests</p>
      {people.map((p, i) => (
        <div className="list-row" key={i}>
          <span className="avatar" />
          <span className="bar" style={{ width: p.a }} />
          <span className="bar" style={{ width: p.b }} />
          <span className={`pill${p.s === "Pending" ? " pill--pending" : ""}`}>{p.s}</span>
        </div>
      ))}
    </Frame>
  );
}

export function QuizMock() {
  return (
    <Frame>
      <div className="quiz">
        <div className="quiz__q">Choose the correct sentence</div>
        <div className="quiz__o">She don&apos;t like coffee.</div>
        <div className="quiz__o quiz__o--right">She doesn&apos;t like coffee.</div>
        <div className="quiz__o">She not like coffee.</div>
      </div>
    </Frame>
  );
}

/** Desktop screen with a phone overlapping its lower right corner (rules 7b). */
export function BookingPair() {
  return (
    <div className="device-pair" aria-hidden="true">
      <BookingMock />
      <div className="device-pair__phone">
        <i className="c1" />
        <i />
        <i className="c2" />
        <i />
        <i className="c1" />
      </div>
    </div>
  );
}

export const mockups = { bookings: BookingMock, hr: HrMock, english: QuizMock } as const;
