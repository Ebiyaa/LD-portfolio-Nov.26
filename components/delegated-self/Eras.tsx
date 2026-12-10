/** "Thirty years of removing the middleman": three blue-edged era cards (Figma 293:42002). */
const ERAS = [
  {
    title: "Computerized Credit Scoring",
    body: "Since the era of FICO credit scores, a person's access to money is decided by pre-defined model rather than a human manager.",
  },
  {
    title: "Digital Banking",
    body: "The internet and the smartphone powered the digital banking era where settlements got faster. The banking relationship customers had with institutions moved into apps.",
  },
  {
    title: "Decentralized Finance (DeFi)",
    body: "Money now settles on rails that are final by design, with no account layer at all. It’s faster than the digital banking era, and open to anyone, with no mediating banking institutions.",
  },
];

export default function Eras() {
  return (
    <ul className="ds-eras">
      {ERAS.map(({ title, body }) => (
        <li key={title} className="ds-era">
          <h3 className="ds-era__title">{title}</h3>
          <p>{body}</p>
        </li>
      ))}
    </ul>
  );
}
