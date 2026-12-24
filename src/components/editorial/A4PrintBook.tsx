import type { Article, Chapter } from '../../types/book';
import type { ArticleArtDirection, ArticlePalette } from '../../data/articleArtDirection';
import type { ArticleEnrichment } from '../../data/enrichment/types';
import type { ArticleVisualSpec } from '../../data/articleVisuals';
import { SKY_BLUE_ENCYCLOPEDIA } from '../../data/encyclopedia/skyBlue';
import { BOOK_ASSETS } from '../../data/assets';

interface A4PrintBookProps {
  article: Article;
  chapter: Chapter;
  visual: ArticleVisualSpec;
  enrichment: ArticleEnrichment;
  art: ArticleArtDirection;
  basePageNumber: number;
}

function PrintHeader({
  side,
  chapterTitle,
  articleTitle,
  palette,
}: {
  side: 'verso' | 'recto';
  chapterTitle: string;
  articleTitle: string;
  palette: ArticlePalette;
}) {
  return (
    <header
      className="relative pb-[2mm] mb-[3.5mm] border-b flex items-center justify-between text-[7.8pt] tracking-[0.15em] uppercase leading-none shrink-0 font-sans"
      style={{ borderColor: palette.cardBorder, color: palette.mutedInk }}
    >
      {side === 'verso' ? (
        <>
          <span className="font-bold" style={{ color: palette.ink }}>
            GÜNLÜK MAKALE
          </span>
          <span className="font-semibold">{chapterTitle}</span>
        </>
      ) : (
        <>
          <span className="font-semibold">{articleTitle}</span>
          <span
            className="font-editorial italic text-[9.5pt] font-semibold tracking-normal normal-case"
            style={{ color: palette.primary }}
          >
            Türkçe Ansiklopedi
          </span>
        </>
      )}
      <span
        aria-hidden="true"
        className="absolute -bottom-[1mm] left-1/2 -translate-x-1/2 w-[2mm] h-[2mm] rotate-45"
        style={{ backgroundColor: palette.primary }}
      />
    </header>
  );
}

function PrintFooter({
  side,
  pageNumber,
  label,
  palette,
}: {
  side: 'verso' | 'recto';
  pageNumber: number;
  label: string;
  palette: ArticlePalette;
}) {
  return (
    <footer
      className="pt-[2.5mm] border-t flex items-center justify-between text-[8.2pt] leading-none shrink-0 font-sans"
      style={{ borderColor: palette.cardBorder, color: palette.mutedInk }}
    >
      {side === 'verso' ? (
        <>
          <span
            className="font-display font-semibold text-[9.5pt] tabular-nums"
            style={{ color: palette.primary }}
          >
            {pageNumber}
          </span>
          <span className="tracking-[0.14em] uppercase">{label}</span>
        </>
      ) : (
        <>
          <span className="tracking-[0.14em] uppercase">{label}</span>
          <span
            className="font-display font-semibold text-[9.5pt] tabular-nums"
            style={{ color: palette.primary }}
          >
            {pageNumber}
          </span>
        </>
      )}
    </footer>
  );
}

/**
 * Dedicated A4 (210mm × 297mm) print-only encyclopedia edition.
 * Uses each article's unique topic-matched color palette and 100% real photographs.
 */
export function A4PrintBook({
  article,
  chapter,
  visual,
  enrichment,
  art,
  basePageNumber,
}: A4PrintBookProps) {
  const { palette } = art;
  const isSkyBlue = article.id === 'gokyuzu-neden-mavidir';

  if (isSkyBlue) {
    const d = SKY_BLUE_ENCYCLOPEDIA;
    return (
      <div className="print-book-root" aria-hidden="true">
        {/* PRINT PAGE 1 — Recto */}
        <section
          className="book-page book-page--recto"
          style={{ backgroundColor: palette.pageBg[0], color: palette.ink }}
        >
          <div className="flex flex-col flex-1">
            <PrintHeader
              side="recto"
              chapterTitle={chapter.title}
              articleTitle={article.title}
              palette={palette}
            />
            <div className="flex flex-col gap-[3mm]">
              <header
                className="rounded-[2mm] px-[5mm] py-[3.5mm]"
                style={{ backgroundColor: palette.bandBg, color: palette.bandText }}
              >
                <p className="text-[7.8pt] tracking-[0.18em] uppercase font-sans text-white/80">
                  {chapter.title} · Makale {String(article.number).padStart(2, '0')}
                </p>
                <h1 className="font-display text-[23pt] font-bold leading-[1.1] mt-[1mm] text-white">
                  {article.title}
                </h1>
                <p className="font-editorial italic text-[11.5pt] text-white/90 mt-[0.8mm]">
                  {article.subtitle}
                </p>
              </header>

              <figure>
                <div
                  className="w-full h-[54mm] overflow-hidden"
                  style={{ border: `1px solid ${palette.cardBorder}` }}
                >
                  <img
                    src={BOOK_ASSETS.blueSky}
                    alt="Açık ve berrak mavi gökyüzü"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption
                  className="text-[8.1pt] font-sans mt-[1.2mm] leading-[1.35]"
                  style={{ color: palette.mutedInk }}
                >
                  {d.p1.caption}
                </figcaption>
              </figure>

              <h2
                className="font-display text-[13.5pt] font-bold border-b pb-[0.8mm]"
                style={{ color: palette.primary, borderColor: palette.cardBorder }}
              >
                {d.p1.heading}
              </h2>

              <div className="flex flex-col gap-[2.3mm]">
                {d.p1.paragraphs.map((para, idx) => (
                  <p key={idx} className="print-prose text-[10.3pt] leading-[1.46]">
                    {para}
                  </p>
                ))}
              </div>

              <aside
                className="rounded-[2mm] px-[4mm] py-[2.5mm]"
                style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
              >
                <div className="flex items-baseline justify-between mb-[1mm]">
                  <span
                    className="text-[8pt] font-sans font-semibold uppercase tracking-[0.14em]"
                    style={{ color: palette.primary }}
                  >
                    {d.p1.sideTitle}
                  </span>
                  <span className="text-[7.8pt] font-sans" style={{ color: palette.mutedInk }}>
                    Deniz seviyesi · kuru hava
                  </span>
                </div>
                <div
                  className="w-full h-[4mm] rounded-[1mm] overflow-hidden flex my-[1mm]"
                  style={{ border: `1px solid ${palette.cardBorder}` }}
                >
                  <div style={{ width: '78%', backgroundColor: '#164F85' }} />
                  <div style={{ width: '21%', backgroundColor: '#2B7BB5' }} />
                  <div style={{ width: '1%', backgroundColor: '#7AA6C2' }} />
                </div>
                <div className="grid grid-cols-4 gap-[3mm] pt-[1.2mm] text-[8pt] font-sans tabular-nums">
                  {d.p1.sideRows.map((row, idx) => (
                    <div key={idx}>
                      <strong>{row.value}</strong>{' '}
                      <span style={{ color: palette.mutedInk }}>{row.label}</span>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </div>
          <PrintFooter side="recto" pageNumber={basePageNumber} label={chapter.title} palette={palette} />
        </section>

        {/* PRINT PAGE 2 — Verso */}
        <section
          className="book-page book-page--verso"
          style={{ backgroundColor: palette.pageBg[1], color: palette.ink }}
        >
          <div className="flex flex-col flex-1">
            <PrintHeader
              side="verso"
              chapterTitle={chapter.title}
              articleTitle={article.title}
              palette={palette}
            />
            <div className="flex flex-col gap-[3mm]">
              <header className="border-b pb-[1.6mm]" style={{ borderColor: palette.cardBorder }}>
                <p
                  className="text-[8pt] tracking-[0.16em] uppercase font-sans"
                  style={{ color: palette.secondary }}
                >
                  Bölüm II · Optik ve Atmosfer Fiziği
                </p>
                <div className="flex items-baseline justify-between gap-[4mm] mt-[0.8mm]">
                  <h2
                    className="font-display text-[15pt] font-bold"
                    style={{ color: palette.primary }}
                  >
                    {d.p2.heading}
                  </h2>
                  <span className="font-editorial italic text-[10.5pt]" style={{ color: palette.mutedInk }}>
                    {d.p2.subheading}
                  </span>
                </div>
              </header>

              <div className="grid grid-cols-2 gap-[5.5mm] relative">
                <div
                  className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px"
                  style={{ backgroundColor: palette.cardBorder }}
                />
                <p className="print-prose text-[10.2pt] leading-[1.46]">{d.p2.paragraphs[0]}</p>
                <p className="print-prose text-[10.2pt] leading-[1.46]">{d.p2.paragraphs[1]}</p>
              </div>

              <figure>
                <div
                  className="w-full h-[50mm] overflow-hidden"
                  style={{ border: `1px solid ${palette.cardBorder}` }}
                >
                  <img
                    src={BOOK_ASSETS.scienceSpace}
                    alt="Cam prizmadan geçen beyaz ışığın tayf renklerine ayrılması"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption
                  className="text-[8.1pt] font-sans mt-[1.2mm] leading-[1.35]"
                  style={{ color: palette.mutedInk }}
                >
                  {d.p2.diagramCaption}
                </figcaption>
              </figure>

              <div className="flex flex-col gap-[2.3mm]">
                {d.p2.paragraphs.slice(2).map((para, idx) => (
                  <p key={idx} className="print-prose text-[10.2pt] leading-[1.46]">
                    {para}
                  </p>
                ))}
              </div>

              <section
                className="rounded-[2mm] px-[4mm] py-[2.5mm]"
                style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
              >
                <p
                  className="text-[8pt] font-sans font-semibold uppercase tracking-[0.14em] mb-[1.2mm]"
                  style={{ color: palette.primary }}
                >
                  {d.p2.tableTitle}
                </p>
                <table className="w-full border-collapse text-[8.8pt] font-sans">
                  <thead>
                    <tr
                      className="border-y text-left text-[7.8pt] uppercase tracking-[0.12em]"
                      style={{ borderColor: palette.cardBorder, color: palette.mutedInk }}
                    >
                      <th className="py-[1mm] font-semibold">Renk</th>
                      <th className="py-[1mm] font-semibold">Dalga Boyu</th>
                      <th className="py-[1mm] font-semibold text-right">Saçılma Gücü</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.p2.tableRows.map((row, idx) => (
                      <tr
                        key={idx}
                        className="border-b last:border-b-0"
                        style={{ borderColor: palette.cardBorder }}
                      >
                        <td className="py-[1mm] flex items-center gap-[2mm] font-medium">
                          <span
                            className="w-[3mm] h-[3mm] inline-block border border-black/15"
                            style={{ backgroundColor: row.hex }}
                          />
                          {row.color}
                        </td>
                        <td className="py-[1mm] tabular-nums" style={{ color: palette.mutedInk }}>
                          {row.wavelength}
                        </td>
                        <td className="py-[1mm] tabular-nums text-right">{row.scatter}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            </div>
          </div>
          <PrintFooter side="verso" pageNumber={basePageNumber + 1} label={article.title} palette={palette} />
        </section>

        {/* PRINT PAGE 3 — Recto */}
        <section
          className="book-page book-page--recto"
          style={{ backgroundColor: palette.pageBg[2], color: palette.ink }}
        >
          <div className="flex flex-col flex-1">
            <PrintHeader
              side="recto"
              chapterTitle={chapter.title}
              articleTitle={article.title}
              palette={palette}
            />
            <div className="flex flex-col gap-[3.2mm]">
              <header className="border-b pb-[1.6mm]" style={{ borderColor: palette.cardBorder }}>
                <p
                  className="text-[8pt] tracking-[0.16em] uppercase font-sans"
                  style={{ color: palette.secondary }}
                >
                  Bölüm III · Işık Açısı ve Gezegenler
                </p>
                <h2 className="font-display text-[15pt] font-bold mt-[0.8mm]" style={{ color: palette.primary }}>
                  {d.p3.heading}
                </h2>
              </header>

              <figure>
                <div
                  className="w-full h-[54mm] overflow-hidden"
                  style={{ border: `1px solid ${palette.cardBorder}` }}
                >
                  <img
                    src={BOOK_ASSETS.deepSpaceNebula}
                    alt="Dünya'nın ince mavi atmosferi ve karanlık uzay"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption
                  className="text-[8.1pt] font-sans mt-[1.2mm] leading-[1.35]"
                  style={{ color: palette.mutedInk }}
                >
                  {d.p3.diagramCaption}
                </figcaption>
              </figure>

              <div className="flex flex-col gap-[2.3mm]">
                {d.p3.paragraphs.map((para, idx) => (
                  <p key={idx} className="print-prose text-[10.2pt] leading-[1.46]">
                    {para}
                  </p>
                ))}
              </div>

              <section>
                <p
                  className="text-[8pt] font-sans font-semibold uppercase tracking-[0.14em] mb-[1.2mm]"
                  style={{ color: palette.primary }}
                >
                  {d.p3.planetTitle}
                </p>
                <div
                  className="grid grid-cols-2 gap-[3mm] border-y py-[2mm]"
                  style={{ borderColor: palette.cardBorder }}
                >
                  {d.p3.planets.map((pl, idx) => (
                    <div key={idx} className="leading-[1.3]">
                      <p className="text-[9.2pt] font-bold">
                        <span>{pl.name}</span>{' '}
                        <span className="font-normal" style={{ color: palette.mutedInk }}>
                          · {pl.sky}
                        </span>
                      </p>
                      <p className="text-[8.2pt] font-sans" style={{ color: palette.mutedInk }}>
                        {pl.reason}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
          <PrintFooter side="recto" pageNumber={basePageNumber + 2} label={article.title} palette={palette} />
        </section>

        {/* PRINT PAGE 4 — Verso */}
        <section
          className="book-page book-page--verso"
          style={{ backgroundColor: palette.pageBg[3], color: palette.ink }}
        >
          <div className="flex flex-col flex-1">
            <PrintHeader
              side="verso"
              chapterTitle={chapter.title}
              articleTitle={article.title}
              palette={palette}
            />
            <div className="flex flex-col gap-[3.5mm]">
              <header className="border-b pb-[1.6mm]" style={{ borderColor: palette.cardBorder }}>
                <h2 className="font-display text-[15pt] font-bold" style={{ color: palette.primary }}>
                  {d.p4.heading}
                </h2>
              </header>

              <div className="flex flex-col gap-[2.2mm]">
                {d.p4.extraParagraphs.map((para, idx) => (
                  <p key={idx} className="print-prose text-[10pt] leading-[1.46]">
                    {para}
                  </p>
                ))}
              </div>

              <section
                className="rounded-[2mm] px-[4mm] py-[3mm]"
                style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
              >
                <p
                  className="text-[8pt] font-sans font-semibold uppercase tracking-[0.14em] mb-[1.4mm]"
                  style={{ color: palette.primary }}
                >
                  {d.p4.factsTitle}
                </p>
                <ol className="grid grid-cols-2 gap-x-[5mm] gap-y-[1.6mm] text-[8.8pt] font-sans leading-[1.38]">
                  {d.p4.facts.map((fact, idx) => (
                    <li key={idx} className="flex items-start gap-[1.8mm]">
                      <span className="font-display font-bold shrink-0" style={{ color: palette.primary }}>
                        {idx + 1}.
                      </span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <section>
                <h3 className="font-display text-[12pt] font-bold mb-[1.5mm]" style={{ color: palette.primary }}>
                  {d.p4.conclusionTitle}
                </h3>
                <div className="grid grid-cols-2 gap-[5.5mm] relative">
                  <div
                    className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px"
                    style={{ backgroundColor: palette.cardBorder }}
                  />
                  {d.p4.conclusionParagraphs.map((para, idx) => (
                    <p key={idx} className="print-prose text-[9.7pt] leading-[1.45]">
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            </div>
          </div>
          <PrintFooter
            side="verso"
            pageNumber={basePageNumber + 3}
            label="GÜNLÜK MAKALE · Dilnoza Sabirova"
            palette={palette}
          />
        </section>
      </div>
    );
  }

  /* Standard 4-page A4 print layout for the remaining 49 articles (topic-colored, 100% real photos) */
  const sec1 = article.sections[0];
  const sec2 = article.sections[1];
  const sec3 = article.sections[2];
  const page2Photo = visual.tertiaryImage
    ? { src: visual.tertiaryImage, caption: visual.tertiaryCaption }
    : visual.secondaryImage
    ? { src: visual.secondaryImage, caption: visual.secondaryCaption }
    : undefined;

  return (
    <div className="print-book-root" aria-hidden="true">
      {/* Page 1 — Recto */}
      <section
        className="book-page book-page--recto"
        style={{ backgroundColor: palette.pageBg[0], color: palette.ink }}
      >
        <div className="flex flex-col flex-1">
          <PrintHeader side="recto" chapterTitle={chapter.title} articleTitle={article.title} palette={palette} />
          <div className="flex flex-col gap-[4.5mm]">
            <header
              className="text-center border-b pb-[2.2mm]"
              style={{ borderColor: palette.cardBorder }}
            >
              <p
                className="text-[8.2pt] font-sans font-bold tracking-[0.18em] uppercase"
                style={{ color: palette.secondary }}
              >
                {chapter.title} · Makale {String(article.number).padStart(2, '0')}
              </p>
              <h1
                className="font-display text-[23.5pt] font-bold leading-[1.1] mt-[1mm]"
                style={{ color: palette.primary }}
              >
                {article.title}
              </h1>
              <p className="font-editorial italic text-[12pt] mt-[1mm]" style={{ color: palette.mutedInk }}>
                {article.subtitle}
              </p>
            </header>

            {visual.heroImage && (
              <figure>
                <div
                  className="w-full h-[76mm] overflow-hidden"
                  style={{ border: `1px solid ${palette.cardBorder}` }}
                >
                  <img
                    src={visual.heroImage}
                    alt={visual.heroCaption ?? article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                {visual.heroCaption && (
                  <figcaption
                    className="text-[8.2pt] font-sans mt-[1.5mm] leading-[1.36]"
                    style={{ color: palette.mutedInk }}
                  >
                    Şekil {article.number}.1 — {visual.heroCaption}
                  </figcaption>
                )}
              </figure>
            )}

            <h2
              className="font-display text-[14.5pt] font-bold border-b pb-[1mm]"
              style={{ color: palette.primary, borderColor: palette.cardBorder }}
            >
              {sec1?.heading}
            </h2>
            <div className="flex flex-col gap-[3mm]">
              {sec1?.paragraphs.map((para, i) => (
                <p key={i} className="print-prose text-[10.4pt] leading-[1.5]">
                  {para}
                </p>
              ))}
            </div>

            <blockquote
              className="border-y py-[2.8mm] text-center font-editorial italic text-[12.6pt]"
              style={{ borderColor: palette.cardBorder, color: palette.primary }}
            >
              “{article.quote}”
            </blockquote>
          </div>
        </div>
        <PrintFooter side="recto" pageNumber={basePageNumber} label={chapter.title} palette={palette} />
      </section>

      {/* Page 2 — Verso */}
      <section
        className="book-page book-page--verso"
        style={{ backgroundColor: palette.pageBg[1], color: palette.ink }}
      >
        <div className="flex flex-col flex-1">
          <PrintHeader side="verso" chapterTitle={chapter.title} articleTitle={article.title} palette={palette} />
          <div className="flex flex-col gap-[4.5mm]">
            <section className="flex flex-col gap-[2.8mm]">
              <h2
                className="font-display text-[15pt] font-bold border-b pb-[1mm]"
                style={{ color: palette.primary, borderColor: palette.cardBorder }}
              >
                {sec2?.heading}
              </h2>
              {sec2?.paragraphs.map((para, i) => (
                <p key={i} className="print-prose text-[10.4pt] leading-[1.5]">
                  {para}
                </p>
              ))}
            </section>

            {page2Photo ? (
              <figure>
                <div
                  className="w-full h-[60mm] overflow-hidden rounded-[2mm]"
                  style={{ border: `1px solid ${palette.cardBorder}` }}
                >
                  <img
                    src={page2Photo.src}
                    alt={page2Photo.caption ?? article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                {page2Photo.caption && (
                  <figcaption
                    className="text-[8.2pt] font-sans mt-[1.5mm] leading-[1.36]"
                    style={{ color: palette.mutedInk }}
                  >
                    Şekil {article.number}.2 — {page2Photo.caption}
                  </figcaption>
                )}
              </figure>
            ) : (
              <section
                className="rounded-[2mm] px-[4mm] py-[3mm]"
                style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
              >
                <p
                  className="text-[7.8pt] font-sans font-semibold uppercase tracking-[0.16em] mb-[2.2mm]"
                  style={{ color: palette.primary }}
                >
                  Başlıca Kavramlar
                </p>
                <div className="grid grid-cols-2 gap-x-[5mm] gap-y-[2.6mm]">
                  {visual.pins.slice(0, 4).map((pin) => (
                    <div
                      key={pin.number}
                      className="border-b border-dotted pb-[1.8mm]"
                      style={{ borderColor: palette.cardBorder }}
                    >
                      <p
                        className="text-[8.4pt] font-sans font-semibold uppercase tracking-[0.08em]"
                        style={{ color: palette.primary }}
                      >
                        {String(pin.number).padStart(2, '0')} · {pin.title}
                      </p>
                      <p className="text-[8.9pt] font-sans leading-[1.38] mt-[0.6mm]">
                        {pin.text}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="flex flex-col gap-[2.8mm]">
              <h2
                className="font-display text-[15pt] font-bold border-b pb-[1mm]"
                style={{ color: palette.secondary, borderColor: palette.cardBorder }}
              >
                {sec3?.heading}
              </h2>
              {sec3?.paragraphs.map((para, i) => (
                <p key={i} className="print-prose text-[10.4pt] leading-[1.5]">
                  {para}
                </p>
              ))}
            </section>
          </div>
        </div>
        <PrintFooter side="verso" pageNumber={basePageNumber + 1} label={article.title} palette={palette} />
      </section>

      {/* Page 3 — Recto */}
      <section
        className="book-page book-page--recto"
        style={{ backgroundColor: palette.pageBg[2], color: palette.ink }}
      >
        <div className="flex flex-col flex-1">
          <PrintHeader side="recto" chapterTitle={chapter.title} articleTitle={article.title} palette={palette} />
          <div className="flex flex-col gap-[5mm]">
            <header className="border-b pb-[1.8mm]" style={{ borderColor: palette.cardBorder }}>
              <p
                className="text-[8pt] font-sans tracking-[0.18em] uppercase"
                style={{ color: palette.secondary }}
              >
                Bölüm III · Ayrıntılı İnceleme
              </p>
              <h2
                className="font-display text-[15.5pt] font-bold mt-[0.8mm]"
                style={{ color: palette.primary }}
              >
                {enrichment.deepHeading}
              </h2>
            </header>

            <div className="flex flex-col gap-[3.5mm]">
              {enrichment.deepParagraphs.map((para, i) => (
                <p key={i} className="print-prose text-[10.5pt] leading-[1.52]">
                  {para}
                </p>
              ))}
            </div>

            <table className="w-full border-collapse text-[9.3pt] font-sans">
              <thead>
                <tr
                  className="border-y text-left text-[7.8pt] uppercase tracking-[0.14em]"
                  style={{ borderColor: palette.cardBorder, color: palette.primary }}
                >
                  <th className="py-[1.5mm] font-semibold">Ölçüm / Gösterge</th>
                  <th className="py-[1.5mm] font-semibold text-right">Değer</th>
                </tr>
              </thead>
              <tbody>
                {enrichment.stats.map((st, idx) => (
                  <tr
                    key={idx}
                    className="border-b"
                    style={{ borderColor: palette.cardBorder }}
                  >
                    <td className="py-[1.6mm]">{st.label}</td>
                    <td
                      className="py-[1.6mm] text-right font-display font-bold tabular-nums"
                      style={{ color: palette.primary }}
                    >
                      {st.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <PrintFooter side="recto" pageNumber={basePageNumber + 2} label={article.title} palette={palette} />
      </section>

      {/* Page 4 — Verso */}
      <section
        className="book-page book-page--verso"
        style={{ backgroundColor: palette.pageBg[3], color: palette.ink }}
      >
        <div className="flex flex-col flex-1">
          <PrintHeader side="verso" chapterTitle={chapter.title} articleTitle={article.title} palette={palette} />
          <div className="flex flex-col gap-[5mm]">
            <header
              className="border-b pb-[1.8mm] flex items-baseline justify-between"
              style={{ borderColor: palette.cardBorder }}
            >
              <h2 className="font-display text-[15.5pt] font-bold" style={{ color: palette.primary }}>
                Ek Keşifler ve Özet
              </h2>
              <span className="text-[8pt] font-sans tracking-[0.16em] uppercase" style={{ color: palette.secondary }}>
                Bölüm IV
              </span>
            </header>

            <div className="grid grid-cols-2 gap-[6mm] relative">
              <div
                className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px"
                style={{ backgroundColor: palette.cardBorder }}
              />
              <section className="flex flex-col gap-[2mm]">
                <h3 className="font-display text-[12.2pt] font-bold" style={{ color: palette.primary }}>
                  {enrichment.sideArticle.title}
                </h3>
                <p className="print-prose text-[10.2pt] leading-[1.5]">
                  {enrichment.sideArticle.body}
                </p>
              </section>
              <section className="flex flex-col gap-[2mm]">
                <h3 className="font-display text-[12.2pt] font-bold" style={{ color: palette.secondary }}>
                  {enrichment.secondSideArticle.title}
                </h3>
                <p className="print-prose text-[10.2pt] leading-[1.5]">
                  {enrichment.secondSideArticle.body}
                </p>
              </section>
            </div>

            <aside
              className="rounded-[2mm] px-[4mm] py-[2.8mm]"
              style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
            >
              <p
                className="text-[7.8pt] font-sans font-semibold uppercase tracking-[0.14em] mb-[1mm]"
                style={{ color: palette.primary }}
              >
                Doğada ve Gündelik Yaşamda Gözlem
              </p>
              <p className="text-[9.8pt] font-sans leading-[1.48]">{enrichment.observationTip}</p>
            </aside>

            <section>
              <p
                className="text-[8pt] font-sans font-semibold uppercase tracking-[0.15em] mb-[2mm]"
                style={{ color: palette.primary }}
              >
                Bir Bakışta Öne Çıkan Bilgiler
              </p>
              <ol
                className="divide-y border-t text-[9.5pt] font-sans leading-[1.48]"
                style={{ borderColor: palette.cardBorder }}
              >
                {article.didYouKnow.slice(0, 3).map((d, i) => (
                  <li
                    key={i}
                    className="py-[2mm] flex items-start gap-[2.5mm]"
                    style={{ borderColor: palette.cardBorder }}
                  >
                    <span className="font-display font-bold tabular-nums shrink-0" style={{ color: palette.primary }}>
                      0{i + 1}
                    </span>
                    <span>{d}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
        <PrintFooter
          side="verso"
          pageNumber={basePageNumber + 3}
          label="GÜNLÜK MAKALE · Dilnoza Sabirova"
          palette={palette}
        />
      </section>
    </div>
  );
}
