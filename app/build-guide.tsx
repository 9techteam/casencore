import Image from 'next/image';
import Link from 'next/link';

const builds = [
  ['gaming', 'Gaming PCs', 'Match your favourite games, screen resolution, and target frame rate.', 'GPU, CPU, and cooling'],
  ['creative', 'Editing & 3D workstations', 'For video editing, high resolution footage, and 3D rendering.', 'GPU memory, RAM, and SSD space'],
  ['development', 'Developer workstations', 'For builds, containers, local databases, and virtual machines.', 'CPU cores, RAM, and SSD capacity'],
  ['office', 'Home & office PCs', 'Quiet daily systems for work, study, and video calls.', 'Quiet cooling and room to upgrade'],
] as const;

export function BuildGuide({ whatsappNumber }: { whatsappNumber: string | null }) {
  return (
    <section className="shell home-section" id="use-cases" aria-labelledby="use-cases-title">
      <div className="section-heading build-heading">
        <h2 id="use-cases-title">Pick your kind of PC.</h2>
        <p>See which parts matter most for gaming, creative work, development, and everyday use.</p>
        <Link className="text-link" href="/builds">Browse example builds</Link>
      </div>
      <ul className="build-grid">
        {builds.map(([slug, title, description, focus]) => {
          const message = `Hi CaseNCore, I'd like help with ${title.toLowerCase()}.\nMain apps or games: \nBudget: \nParts I already own: `;
          const href = whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}` : '#consultation';

          return (
            <li className="build-card" id={`build-${slug}`} key={slug}>
              <div className="build-image">
                <Image
                  src={`/builds/${slug}.webp`}
                  alt=""
                  fill
                  sizes={slug === 'gaming' ? '(min-width: 1360px) 650px, (min-width: 640px) 48vw, 95vw' : '(min-width: 1360px) 200px, (min-width: 1024px) 16vw, (min-width: 640px) 48vw, 95vw'}
                />
              </div>
              <div className="build-copy">
                <h3>{title}</h3>
                <p>{description}</p>
                <p className="build-focus"><strong>Prioritise</strong> {focus}</p>
                <a className="text-link" href={href} aria-label={`Get build advice for ${title}`}>Get build advice</a>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
