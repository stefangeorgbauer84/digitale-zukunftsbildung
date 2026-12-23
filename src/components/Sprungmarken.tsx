/** Schmale Leiste mit Sprungzielen für lange Seiten. */
export default function Sprungmarken({ ziele }: { ziele: [id: string, text: string][] }) {
  return (
    <nav aria-label="Auf dieser Seite" className="px-6 py-4 font-body text-sm">
      <ul className="mx-auto flex max-w-7xl flex-wrap gap-x-6 gap-y-1">
        {ziele.map(([id, text]) => (
          <li key={id}>
            <a href={`#${id}`} className="inline-block py-1.5 font-700 text-primary-dark underline underline-offset-4 hover:text-primary-medium">
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
