import { useState } from 'react';
import { CHAPTER_MAP } from '../data/categories';
import type { Article } from '../types/book';

interface ArticlePlateProps {
  article: Article;
  compact?: boolean;
  preferDiagram?: boolean;
  heightClass?: string;
}

function ScientificIllustration({ visualKey, accent }: { visualKey: string; accent: string }) {
  const stroke = 'currentColor';
  const gold = '#B69A68';

  switch (visualKey) {
    case 'rainbow':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
          <g fill="none" strokeWidth="3.2" opacity="0.88">
            <path d="M55 155 A125 125 0 0 1 305 155" stroke="#B65B4A" />
            <path d="M68 155 A112 112 0 0 1 292 155" stroke="#C98A4B" />
            <path d="M81 155 A99 99 0 0 1 279 155" stroke="#C9B25B" />
            <path d="M94 155 A86 86 0 0 1 266 155" stroke="#5E8566" />
            <path d="M107 155 A73 73 0 0 1 253 155" stroke="#4D7088" />
          </g>
          <path d="M22 156 H338" stroke={stroke} strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="180" cy="112" r="22" fill="none" stroke={gold} strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="72" y1="74" x2="162" y2="104" stroke={gold} strokeWidth="1.4" />
          <line x1="196" y1="104" x2="294" y2="66" stroke="#B65B4A" strokeWidth="1" strokeDasharray="4 3" />
          <line x1="196" y1="112" x2="296" y2="82" stroke="#4D7088" strokeWidth="1" strokeDasharray="4 3" />
          <text x="180" y="176" textAnchor="middle" fill={stroke} opacity="0.55" fontSize="9" fontFamily="serif">
            40° – 42° IŞIK KIRILMASI
          </text>
        </svg>
      );
    case 'sky-scattering':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
          <path d="M40 165 Q180 120 320 165" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.65" />
          <path d="M40 142 Q180 96 320 142" fill="none" stroke={gold} strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="66" cy="54" r="20" fill="none" stroke={gold} strokeWidth="1.4" />
          <circle cx="66" cy="54" r="8" fill={gold} opacity="0.45" />
          <line x1="88" y1="62" x2="180" y2="96" stroke={gold} strokeWidth="1.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={180 + Math.cos(rad) * 8}
                y1={96 + Math.sin(rad) * 8}
                x2={180 + Math.cos(rad) * 34}
                y2={96 + Math.sin(rad) * 34}
                stroke="#4D7088"
                strokeWidth="1.2"
                strokeDasharray="3 2"
              />
            );
          })}
          <circle cx="180" cy="96" r="6" fill="#4D7088" opacity="0.85" />
          <line x1="186" y1="98" x2="296" y2="128" stroke="#B65B4A" strokeWidth="1.3" opacity="0.7" />
          <text x="180" y="178" textAnchor="middle" fill={stroke} opacity="0.55" fontSize="9" fontFamily="serif">
            RAYLEIGH SAÇILMASI · KISA DALGA BOYU
          </text>
        </svg>
      );
    case 'lightning':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
          <path d="M96 76 C84 56 106 34 134 40 C148 22 188 22 204 42 C232 34 260 52 252 76 Z" fill={stroke} opacity="0.1" stroke={stroke} strokeOpacity="0.45" strokeWidth="1.3" />
          <path d="M182 76 L160 112 L182 114 L154 156" fill="none" stroke={gold} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M168 112 L198 134" fill="none" stroke={gold} strokeWidth="1.4" strokeLinejoin="round" opacity="0.75" />
          <circle cx="140" cy="60" r="3" fill={stroke} opacity="0.55" />
          <text x="122" y="54" fill={stroke} opacity="0.7" fontSize="11" fontFamily="serif">+</text>
          <text x="218" y="54" fill={stroke} opacity="0.7" fontSize="11" fontFamily="serif">+</text>
          <text x="128" y="70" fill={stroke} opacity="0.7" fontSize="11" fontFamily="serif">−</text>
          <text x="208" y="70" fill={stroke} opacity="0.7" fontSize="11" fontFamily="serif">−</text>
          <path d="M54 158 H306" stroke={stroke} strokeOpacity="0.35" strokeWidth="1" />
          <text x="180" y="177" textAnchor="middle" fill={stroke} opacity="0.55" fontSize="9" fontFamily="serif">
            30.000 °C · STATİK BOŞALMA
          </text>
        </svg>
      );
    case 'snowflake':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
          <g transform="translate(180 88)" stroke={stroke} strokeWidth="1.4" fill="none" opacity="0.82">
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <g key={angle} transform={`rotate(${angle})`}>
                <line x1="0" y1="0" x2="0" y2="-56" />
                <path d="M-12 -32 L0 -42 L12 -32" />
                <path d="M-16 -18 L0 -28 L16 -18" stroke={gold} />
                <circle cx="0" cy="-56" r="2.2" fill={gold} stroke="none" />
              </g>
            ))}
            <polygon points="0,-12 10,-6 10,6 0,12 -10,6 -10,-6" stroke={gold} fill={gold} fillOpacity="0.16" />
          </g>
          <text x="180" y="176" textAnchor="middle" fill={stroke} opacity="0.55" fontSize="9" fontFamily="serif">
            ALTIGEN HİDROJEN BAĞI SİMETRİSİ
          </text>
        </svg>
      );
    case 'volcano':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
          <path d="M60 156 L146 72 L214 72 L300 156 Z" fill={stroke} opacity="0.1" stroke={stroke} strokeOpacity="0.55" strokeWidth="1.4" />
          <path d="M168 156 L173 72 H187 L192 156" fill="#B65B4A" opacity="0.45" />
          <ellipse cx="180" cy="156" rx="44" ry="11" fill="#B65B4A" opacity="0.38" />
          <path d="M148 72 C136 52 156 36 180 42 C204 36 226 50 212 72" fill="none" stroke={gold} strokeWidth="1.4" strokeDasharray="3 3" />
          <path d="M166 56 Q180 28 196 56" fill="none" stroke="#B65B4A" strokeWidth="1.8" />
          <line x1="40" y1="156" x2="320" y2="156" stroke={stroke} strokeOpacity="0.35" strokeWidth="1" />
          <text x="180" y="178" textAnchor="middle" fill={stroke} opacity="0.55" fontSize="9" fontFamily="serif">
            MAGMA ODASI · BACA · KRATER
          </text>
        </svg>
      );
    case 'earthquake':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
          <circle cx="180" cy="108" r="14" fill="#B65B4A" opacity="0.25" />
          <circle cx="180" cy="108" r="32" fill="none" stroke={gold} strokeWidth="1.2" opacity="0.7" />
          <circle cx="180" cy="108" r="54" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
          <polyline points="28,92 84,92 98,64 114,126 128,48 144,132 158,76 172,102 188,82 204,110 220,92 332,92" fill="none" stroke={stroke} strokeOpacity="0.75" strokeWidth="1.5" />
          <line x1="120" y1="154" x2="242" y2="54" stroke={gold} strokeWidth="1.3" strokeDasharray="5 3" />
          <text x="180" y="176" textAnchor="middle" fill={stroke} opacity="0.55" fontSize="9" fontFamily="serif">
            FAY HATTI · P &amp; S SİSMİK DALGALARI
          </text>
        </svg>
      );
    case 'deep-ocean':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
          <path d="M36 48 Q84 36 132 48 T228 48 T324 48" fill="none" stroke="#4D7088" strokeWidth="1.4" />
          <path d="M36 88 H324" stroke={stroke} strokeOpacity="0.18" strokeDasharray="4 4" />
          <path d="M36 128 H324" stroke={stroke} strokeOpacity="0.24" strokeDasharray="4 4" />
          <path d="M36 156 L108 134 L144 156 L192 162 L248 124 L324 156" fill={stroke} opacity="0.1" stroke={stroke} strokeOpacity="0.5" strokeWidth="1.3" />
          <circle cx="192" cy="116" r="4" fill={gold} opacity="0.9" />
          <circle cx="192" cy="116" r="10" fill="none" stroke={gold} strokeOpacity="0.4" />
          <circle cx="118" cy="104" r="2.5" fill={gold} opacity="0.75" />
          <circle cx="248" cy="96" r="2.5" fill={gold} opacity="0.75" />
          <text x="180" y="178" textAnchor="middle" fill={stroke} opacity="0.55" fontSize="9" fontFamily="serif">
            0–200 m AYDINLIK · 11.000 m MARİANA
          </text>
        </svg>
      );
    case 'aurora':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
          <circle cx="180" cy="114" r="40" fill="none" stroke={stroke} strokeOpacity="0.65" strokeWidth="1.4" />
          <path d="M180 74 C98 40 60 114 180 154" fill="none" stroke={gold} strokeWidth="1.1" strokeDasharray="4 3" />
          <path d="M180 74 C262 40 300 114 180 154" fill="none" stroke={gold} strokeWidth="1.1" strokeDasharray="4 3" />
          <path d="M148 76 Q180 44 212 76" fill="none" stroke="#5E8566" strokeWidth="3" opacity="0.75" />
          <path d="M156 66 Q180 38 204 66" fill="none" stroke="#8C6B8A" strokeWidth="2" opacity="0.65" />
          <text x="180" y="177" textAnchor="middle" fill={stroke} opacity="0.55" fontSize="9" fontFamily="serif">
            AURORA BOREALİS · MANYETİK KUTUP
          </text>
        </svg>
      );
    case 'octopus':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
          <ellipse cx="180" cy="70" rx="34" ry="26" fill={accent} fillOpacity="0.14" stroke={stroke} strokeOpacity="0.7" strokeWidth="1.4" />
          <circle cx="168" cy="72" r="5" fill={gold} opacity="0.85" />
          <circle cx="192" cy="72" r="5" fill={gold} opacity="0.85" />
          <circle cx="180" cy="54" r="6" fill="#4D7088" opacity="0.7" />
          <path d="M154 90 Q114 114 106 142" fill="none" stroke={stroke} strokeOpacity="0.65" strokeWidth="2" />
          <path d="M166 94 Q138 124 140 152" fill="none" stroke={stroke} strokeOpacity="0.65" strokeWidth="2" />
          <path d="M180 96 Q174 128 182 156" fill="none" stroke={stroke} strokeOpacity="0.65" strokeWidth="2" />
          <path d="M194 94 Q220 124 218 152" fill="none" stroke={stroke} strokeOpacity="0.65" strokeWidth="2" />
          <path d="M206 90 Q246 114 256 142" fill="none" stroke={stroke} strokeOpacity="0.65" strokeWidth="2" />
          <text x="180" y="177" textAnchor="middle" fill={stroke} opacity="0.55" fontSize="9" fontFamily="serif">
            3 KALP · BAKIR BAZLI MAVİ KAN
          </text>
        </svg>
      );
    case 'honeybee':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
          {[
            [140, 86],
            [180, 63],
            [220, 86],
            [140, 132],
            [180, 109],
            [220, 132],
          ].map(([cx, cy], i) => (
            <polygon
              key={i}
              points={`${cx},${cy - 22} ${cx + 19},${cy - 11} ${cx + 19},${cy + 11} ${cx},${cy + 22} ${cx - 19},${cy + 11} ${cx - 19},${cy - 11}`}
              fill={i === 4 ? gold : 'none'}
              fillOpacity={i === 4 ? 0.25 : 0}
              stroke={gold}
              strokeWidth="1.4"
            />
          ))}
          <text x="180" y="177" textAnchor="middle" fill={stroke} opacity="0.55" fontSize="9" fontFamily="serif">
            ALTIGEN PETEK GEOMETRİSİ
          </text>
        </svg>
      );
    case 'brain':
    case 'ai-network':
    case 'language-brain':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
          {[
            [92, 62],
            [92, 126],
            [180, 46],
            [180, 94],
            [180, 142],
            [268, 70],
            [268, 120],
          ].map(([x1, y1], i, arr) =>
            arr.slice(i + 1).map(([x2, y2], j) =>
              Math.abs(x1 - x2) <= 95 ? (
                <line key={`${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={gold} strokeOpacity="0.45" strokeWidth="1" />
              ) : null
            )
          )}
          {[
            [92, 62],
            [92, 126],
            [180, 46],
            [180, 94],
            [180, 142],
            [268, 70],
            [268, 120],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="10" fill="none" stroke={stroke} strokeOpacity="0.65" strokeWidth="1.2" />
              <circle cx={cx} cy={cy} r="4" fill={i % 2 === 0 ? gold : accent} opacity="0.85" />
            </g>
          ))}
          <text x="180" y="177" textAnchor="middle" fill={stroke} opacity="0.55" fontSize="9" fontFamily="serif">
            {visualKey === 'ai-network'
              ? 'KATMANLI YAPAY SİNİR AĞI'
              : visualKey === 'language-brain'
              ? 'ÇOK DİLLİ SİNİR BAĞLANTILARI'
              : '86 MİLYAR NÖRON · SİNAPTİK AĞ'}
          </text>
        </svg>
      );
    case 'turkish-coffee':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
          <path d="M126 78 H216 L206 132 Q171 144 136 132 Z" fill={gold} fillOpacity="0.14" stroke={stroke} strokeOpacity="0.72" strokeWidth="1.4" />
          <path d="M214 88 C236 86 236 118 210 116" fill="none" stroke={stroke} strokeOpacity="0.72" strokeWidth="1.4" />
          <ellipse cx="171" cy="144" rx="68" ry="8" fill="none" stroke={gold} strokeWidth="1.3" />
          <path d="M150 64 Q146 48 156 38" fill="none" stroke={gold} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M172 62 Q168 42 178 30" fill="none" stroke={gold} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M192 64 Q188 48 198 38" fill="none" stroke={gold} strokeWidth="1.2" strokeLinecap="round" />
          <text x="180" y="177" textAnchor="middle" fill={stroke} opacity="0.55" fontSize="9" fontFamily="serif">
            GELENEKSEL TÜRK KAHVESİ · UNESCO 2013
          </text>
        </svg>
      );
    case 'sundial-time':
    case 'time-zones':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
          <circle cx="180" cy="92" r="56" fill="none" stroke={stroke} strokeOpacity="0.6" strokeWidth="1.4" />
          <circle cx="180" cy="92" r="46" fill="none" stroke={gold} strokeWidth="1" strokeDasharray="3 3" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={180 + Math.cos(rad) * 42}
                y1={92 + Math.sin(rad) * 42}
                x2={180 + Math.cos(rad) * 56}
                y2={92 + Math.sin(rad) * 56}
                stroke={stroke}
                strokeOpacity="0.5"
                strokeWidth="1.1"
              />
            );
          })}
          <line x1="180" y1="92" x2="180" y2="54" stroke={stroke} strokeWidth="1.6" />
          <line x1="180" y1="92" x2="214" y2="108" stroke={gold} strokeWidth="1.6" />
          <circle cx="180" cy="92" r="3.5" fill={gold} />
          <text x="180" y="177" textAnchor="middle" fill={stroke} opacity="0.55" fontSize="9" fontFamily="serif">
            {visualKey === 'time-zones' ? '24 SAAT DİLİMİ · 15° BOYLAM' : 'GÜNEŞ GÖLGESİ · ZAMAN ÖLÇÜMÜ'}
          </text>
        </svg>
      );
    case 'maps-compass':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
          <circle cx="180" cy="92" r="54" fill="none" stroke={gold} strokeWidth="1.3" />
          <polygon points="180,34 190,82 238,92 190,102 180,150 170,102 122,92 170,82" fill={gold} fillOpacity="0.18" stroke={stroke} strokeOpacity="0.7" strokeWidth="1.2" />
          <polygon points="180,48 186,86 224,92 186,98 180,136 174,98 136,92 174,86" fill="none" stroke={gold} strokeWidth="1" />
          <text x="180" y="25" textAnchor="middle" fill={stroke} opacity="0.7" fontSize="10" fontFamily="serif">K</text>
          <text x="180" y="177" textAnchor="middle" fill={stroke} opacity="0.55" fontSize="9" fontFamily="serif">
            PUSULA GÜLÜ · HARİTACILIK
          </text>
        </svg>
      );
    case 'ancient-tree':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
          {[56, 46, 36, 27, 19, 12, 6].map((r, i) => (
            <circle
              key={r}
              cx="180"
              cy="92"
              r={r}
              fill="none"
              stroke={i % 2 === 0 ? stroke : gold}
              strokeOpacity={0.3 + i * 0.08}
              strokeWidth="1.2"
            />
          ))}
          <text x="180" y="177" textAnchor="middle" fill={stroke} opacity="0.55" fontSize="9" fontFamily="serif">
            YILLIK BÜYÜME HALKALARI · DENDROKRONOLOJİ
          </text>
        </svg>
      );
    case 'space-station':
      return (
        <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
          <circle cx="180" cy="106" r="34" fill={accent} fillOpacity="0.16" stroke={stroke} strokeOpacity="0.65" strokeWidth="1.4" />
          <ellipse cx="180" cy="106" rx="108" ry="28" fill="none" stroke={gold} strokeWidth="1.2" strokeDasharray="4 3" transform="rotate(-10 180 106)" />
          <g transform="translate(268 74)">
            <rect x="-18" y="-3" width="12" height="6" fill="none" stroke={stroke} strokeWidth="1.1" />
            <rect x="-3" y="-4" width="6" height="8" fill={gold} />
            <rect x="6" y="-3" width="12" height="6" fill="none" stroke={stroke} strokeWidth="1.1" />
          </g>
          <text x="180" y="177" textAnchor="middle" fill={stroke} opacity="0.55" fontSize="9" fontFamily="serif">
            400 km YÖRÜNGE · 90 DAKİKADA 1 TUR
          </text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 360 190" className="w-full h-full" aria-hidden="true">
          <rect x="76" y="34" width="208" height="122" fill="none" stroke={gold} strokeOpacity="0.55" strokeWidth="1" />
          <circle cx="180" cy="94" r="38" fill="none" stroke={stroke} strokeOpacity="0.45" strokeWidth="1.2" />
          <circle cx="180" cy="94" r="24" fill="none" stroke={gold} strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="118" y1="94" x2="242" y2="94" stroke={stroke} strokeOpacity="0.3" strokeWidth="1" />
          <line x1="180" y1="44" x2="180" y2="144" stroke={stroke} strokeOpacity="0.3" strokeWidth="1" />
          <circle cx="180" cy="94" r="5" fill={gold} />
          <text x="180" y="176" textAnchor="middle" fill={stroke} opacity="0.55" fontSize="9" fontFamily="serif">
            EDİTORYAL BİLİM ÇİZİMİ · {visualKey.replace(/-/g, ' ').toUpperCase()}
          </text>
        </svg>
      );
  }
}

export function ArticlePlate({ article, compact = false, preferDiagram = false, heightClass }: ArticlePlateProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const chapter = CHAPTER_MAP[article.chapterId];
  const showPhoto = !preferDiagram && article.photoImage && !imgFailed;
  const sizing = heightClass ?? (compact ? 'aspect-[16/10]' : 'aspect-[16/9]');

  return (
    <figure className="w-full">
      <div
        className={`relative w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-card)] ${sizing}`}
      >
        {showPhoto ? (
          <img
            src={article.photoImage}
            alt={article.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-4 sm:p-6 paper-texture text-[var(--text-primary)]">
            <ScientificIllustration visualKey={article.visualKey} accent={chapter.accentHex} />
          </div>
        )}
      </div>
      {!compact && (
        <figcaption className="mt-2 font-editorial italic text-[13px] text-[var(--text-muted)] leading-snug">
          {article.figureCaption}
        </figcaption>
      )}
    </figure>
  );
}
