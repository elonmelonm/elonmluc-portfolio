import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import face from '../../assets/refonte/face.webp';
import trou from '../../assets/refonte/trou.webp';
import ombre from '../../assets/refonte/ombre.webp';
import { NUAGE_BOUTON, NUAGE_LARGE, NUAGE_MOBILE } from '../../data/nuage';
import { useCv } from '../../hooks/useCv';
import { useProfile } from '../../hooks/useProfile';
import { getLang } from '../../lib/lang';
import Icon from '../Icon';
import Nuage from '../Nuage';
import Scene from './Scene';

function Tuile({ icone, titre, detail, ...lien }: { icone: string; titre: string; detail: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className="tuile" rel="noopener noreferrer" {...lien}>
      <Icon name={icone} /><span><b>{titre}</b>{detail}</span><Icon name="i-arrow-right" className="ic fl" />
    </a>
  );
}

export default function ContactScene() {
  const { t, i18n } = useTranslation();
  const { profile } = useProfile();
  const cv = useCv(getLang(i18n.language));

  return (
    <Scene id="contact" fond="jour" titre="t6">
      <div className="cote" id="cg">
        <h2 id="t6">{t('site.contact.title')}</h2>
        <div className="pile">
          <Tuile icone="i-envelope" titre={t('site.contact.email')} detail="elonmlucakakpo@gmail.com" href="mailto:elonmlucakakpo@gmail.com" />
          <Tuile icone="i-linkedin" titre="LinkedIn" detail="luc-elonm-akakpo" href="https://linkedin.com/in/luc-elonm-akakpo/" target="_blank" />
        </div>
      </div>

      {/* La photo sort d'une feuille déchirée : le trou, la photo découpée par un masque, puis l'ombre des bords */}
      <div id="breche">
        <img className="trou" src={trou} width={1320} height={1200} alt="" />
        <div className="corps2"><img src={face} width={848} height={1024} alt={t('site.contact.torn')} /></div>
        <img className="ombre" src={ombre} width={660} height={600} alt="" />
      </div>

      <div id="bulle">
        <svg className="bulles" viewBox="0 0 120 120" preserveAspectRatio="none" aria-hidden="true">
          <ellipse className="fd" cx="92" cy="86" rx="27" ry="17" transform="rotate(-6 92 86)" />
          <ellipse className="fd" cx="48" cy="58" rx="17" ry="11.5" transform="rotate(-4 48 58)" />
          <ellipse className="fd" cx="17" cy="34" rx="10.5" ry="7.5" />
        </svg>
        <Nuage trace={NUAGE_LARGE} className="gd" />
        <Nuage trace={NUAGE_MOBILE} className="pt" />
        <div className="dans">
          <p>{t('site.contact.bubble')}</p>
          <a className="b" href={profile.whatsapp.href} target="_blank" rel="noopener noreferrer">
            <Nuage trace={NUAGE_BOUTON} /><Icon name="i-whatsapp" /><span>{t('site.contact.talk')}</span>
          </a>
        </div>
      </div>

      <div className="cote" id="cd">
        <div className="pile">
          <Tuile icone="i-github" titre="GitHub" detail="elonmelonm" href="https://github.com/elonmelonm" target="_blank" />
          <Tuile icone="i-file-earmark-text" titre={t('site.contact.cv')} detail={t('site.contact.cv_text')} href={cv.url} download={cv.downloadName} target="_blank" />
        </div>
      </div>
      <p id="pied">© {new Date().getFullYear()} Elonm Luc Akakpo · <Link to="/contact">{t('site.contact.form')}</Link></p>
    </Scene>
  );
}
