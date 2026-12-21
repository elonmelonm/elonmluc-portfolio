import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import Scene from './Scene';

// Ordre d'apparition des traits de chaque dessin (voir --d dans accueil.css)
const retard = (d: number) => ({ '--d': d }) as CSSProperties;

const DESSINS = [
  <svg key="1" viewBox="0 0 220 150" aria-hidden="true">
    <g className="vit">
    <path className="tr" pathLength={1} d="M22 14h112a12 12 0 0 1 12 12v46a12 12 0 0 1-12 12H62l-22 20V84H22a12 12 0 0 1-12-12V26a12 12 0 0 1 12-12z"/>
    <path className="tr" style={retard(3)} pathLength={1} d="M32 38h84M32 58h52"/>
    </g>
    <rect className="pl po" style={retard(5)} x="112" y="78" width="98" height="52" rx="12"/>
    <path className="tr" style={retard(7)} pathLength={1} d="M143 105l12 11 24-24"/>
  </svg>,
  <svg key="2" viewBox="0 0 220 150" aria-hidden="true">
    <path className="tr" style={retard(2)} pathLength={1} d="M110 46v28M36 104V74h148v30M110 74v30"/>
    <rect className="pl po vit" x="74" y="8" width="72" height="38" rx="8"/>
    <rect className="tr" style={retard(4)} pathLength={1} x="8" y="104" width="56" height="36" rx="8"/>
    <rect className="tr" style={retard(5)} pathLength={1} x="82" y="104" width="56" height="36" rx="8"/>
    <rect className="tr" style={retard(6)} pathLength={1} x="156" y="104" width="56" height="36" rx="8"/>
    <path className="tr" style={retard(8)} pathLength={1} d="M22 122h28M96 122h28M170 122h28"/>
  </svg>,
  <svg key="3" viewBox="0 0 220 150" aria-hidden="true">
    <rect className="tr" pathLength={1} x="12" y="10" width="196" height="130" rx="10"/>
    <path className="tr" style={retard(1)} pathLength={1} d="M12 36h196"/>
    <circle className="bl po" cx="28" cy="23" r="3.5"/>
    <circle className="bl po" cx="41" cy="23" r="3.5"/>
    <g className="vit">
    <rect className="pl po" style={retard(3)} x="28" y="52" width="92" height="72" rx="6"/>
    </g>
    <rect className="bl po" style={retard(5)} x="134" y="52" width="58" height="20" rx="5"/>
    <rect className="tr" style={retard(6)} pathLength={1} x="134" y="84" width="58" height="40" rx="6"/>
  </svg>,
  <svg key="4" viewBox="0 0 220 150" aria-hidden="true">
    <path className="tr" pathLength={1} d="M12 140h196"/>
    <rect className="bl po" style={retard(1)} x="24" y="108" width="26" height="32" rx="4"/>
    <rect className="bl po" style={retard(2)} x="66" y="88" width="26" height="52" rx="4"/>
    <rect className="bl po" style={retard(3)} x="108" y="64" width="26" height="76" rx="4"/>
    <rect className="pl po" style={retard(4)} x="150" y="36" width="26" height="104" rx="4"/>
    <g className="vit">
    <path className="tr" style={retard(5)} pathLength={1} d="M20 84C70 74 118 46 190 12"/>
    <path className="tr" style={retard(9)} pathLength={1} d="M166 8l26 3-10 24"/>
    </g>
  </svg>,
];

export default function MethodScene() {
  const { t } = useTranslation();
  return (
    <Scene id="methode" fond="nuit" titre="t3">
      <h2 id="t3">{t('site.method.title')}</h2>
      <ol id="etapes">
        {DESSINS.map((dessin, i) => (
          <li key={i}>{dessin}<div><h3>{t(`site.method.s${i + 1}`)}</h3><p>{t(`site.method.t${i + 1}`)}</p></div></li>
        ))}
      </ol>
    </Scene>
  );
}
