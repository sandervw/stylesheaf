import { liveLibraries } from "../../../core/catalog/index.ts";

/** The home page: every live library. */
export default function HomePage() {
  const libraries = liveLibraries();
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-3xl font-bold">Stylesheaf</h1>
      <p>React and Tailwind component libraries, one per aesthetic.</p>
      {libraries.length === 0 ? (
        <p>The first library is on its way.</p>
      ) : (
        <ul>
          {libraries.map((library) => (
            <li key={library.slug}>
              <a href={`/${library.slug}`}>{library.name}</a> · {library.era}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
