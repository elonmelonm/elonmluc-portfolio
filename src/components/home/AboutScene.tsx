import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Scene from './Scene';

export default function AboutScene({ total }: { total: number }) {
  const { t } = useTranslation();
  const mots = t('site.about.phrase').split(' ');
  return (
    <Scene id="apropos" fond="nuit" label={t('site.about.label')}>
      <p id="phrase">{mots.map((mot, i) => <span key={i}>{mot}{i < mots.length - 1 && ' '}</span>)}</p>
      <dl id="faits">
        <div><dt>{t('site.about.years')}</dt><dd>{t('site.about.years_text')}</dd></div>
        <div><dt>{t('site.about.count', { count: total })}</dt><dd>{t('site.about.count_text')}</dd></div>
        <div><dt>{t('site.about.city')}</dt><dd>{t('site.about.city_text')}</dd></div>
      </dl>
      <p className="suite"><Link to="/about">{t('site.about.more')}</Link></p>
    </Scene>
  );
}
