import React, { useId, useRef, useState } from 'react';
import type { Language } from '../translations';
import type { CyberItem } from '../data/cyberCoverageContent';

const scenarios = [
  { key: 'ransomware', riskIndex: 0, image: 'ransomware-depozit' },
  { key: 'data', riskIndex: 2, image: 'acces-date-clienti' },
  { key: 'supplier', riskIndex: 5, image: 'platforma-logistica' },
] as const;

type ScenarioCopy = { tab: string; title: string; situation: string; cost: string; question: string };
type ExplorerCopy = {
  title: string; intro: string; labels: [string, string, string];
  note: string; extra: string; scenarios: [ScenarioCopy, ScenarioCopy, ScenarioCopy];
};

// Unsplash License, https://unsplash.com/license
// Kseniia Ilinykh: https://unsplash.com/photos/a-yellow-forklift-in-a-large-warehouse-82ZiY5pzl1c
// Abu Saeid: https://unsplash.com/photos/a-man-sitting-in-front-of-three-computer-monitors-fdGTi4IcaJc
// Bernd Dittrich: https://unsplash.com/photos/an-aerial-view-of-a-parking-lot-with-cars-parked-in-it-OOW6GDsS2_w
const sceneAlt = {
  ro: ['Stivuitor între rafturile unui depozit de mărfuri', 'Specialist IT la o stație de lucru cu mai multe monitoare', 'Vedere aeriană a rampelor de încărcare ale unui centru logistic'],
  ru: ['Погрузчик между складскими стеллажами', 'IT-специалист за рабочим столом с несколькими мониторами', 'Вид сверху на погрузочные площадки логистического центра'],
  en: ['Forklift in a warehouse aisle', 'IT specialist at a workstation with multiple monitors', 'Aerial view of loading bays at a logistics centre'],
};

const copy: Record<Language, ExplorerCopy> = {
  ro: {
    title: 'Cum afectează un atac sau o pană IT activitatea firmei?',
    intro: 'Alege un exemplu ca să vezi ce cheltuieli pot apărea și ce întrebări să pui înainte de semnare.',
    labels: ['Ce se întâmplă', 'Ce costuri pot apărea', 'Ce verifici în ofertă'],
    note: 'Scenarii ilustrative, nu dosare de daună. Acoperirea depinde de condițiile poliței, excluderi, limite și franșiză.',
    extra: 'Alte riscuri cibernetice',
    scenarios: [
      { tab: 'Ransomware', title: 'Un atac ransomware blochează facturarea',
        situation: 'Atacatorii criptează fișierele și cer bani pentru deblocare. Marfa e pregătită, dar angajații nu pot emite facturile.',
        cost: 'Investigația IT, restaurarea sistemului și pierderile din comenzile care nu pot fi onorate.',
        question: 'Polița acoperă recuperarea datelor? Câte ore trebuie să dureze întreruperea ca să poți cere despăgubiri?' },
      { tab: 'Scurgere de date', title: 'Un laptop cu date despre clienți este furat',
        situation: 'Compania trebuie să afle ce date erau pe dispozitiv și dacă au putut fi accesate.',
        cost: 'Investigația tehnică, consilierea juridică și notificările, dacă sunt necesare.',
        question: 'Cum tratează polița pierderea dispozitivelor, costurile de notificare și eventualele pretenții ale persoanelor afectate?' },
      { tab: 'Furnizor IT indisponibil', title: 'Dispecerii nu mai pot programa cursele',
        situation: 'Platforma furnizorului IT nu mai răspunde. Șoferii așteaptă la depozit, iar livrările întârzie.',
        cost: 'Plata orelor suplimentare pentru organizarea manuală a curselor și pierderile din livrările anulate.',
        question: 'Este inclus furnizorul tău? Polița acoperă și o defecțiune tehnică sau numai un atac informatic?' },
    ],
  },
  ru: {
    title: 'Что происходит, когда работа останавливается?',
    intro: 'Выберите сценарий, чтобы понять его последствия для компании и узнать, что проверить перед выбором полиса.',
    labels: ['Что происходит', 'Какие расходы возможны', 'Что проверить в предложении'],
    note: 'Это примеры, а не реальные страховые случаи. Покрытие зависит от условий полиса, исключений, лимитов и франшизы.',
    extra: 'Другие киберриски',
    scenarios: [
      { tab: 'Программа-вымогатель', title: 'Склад не может выставлять счета',
        situation: 'Система выставления счетов дистрибьютора недоступна. Сотрудники не могут оформить документы на отгрузку.',
        cost: 'Расследование, восстановление системы и убытки по заказам, которые компания не может выполнить.',
        question: 'Предусмотрены ли восстановление данных и перерыв в деятельности? С какого момента считается простой и какой лимит применяется?' },
      { tab: 'Утечка данных', title: 'Украден ноутбук с данными клиентов',
        situation: 'Компании нужно выяснить, какие данные были на устройстве и могли ли посторонние получить к ним доступ.',
        cost: 'Техническое расследование, юридическая помощь и уведомления, если они необходимы.',
        question: 'Как полис учитывает утрату устройств, расходы на уведомления и возможные претензии пострадавших?' },
      { tab: 'Сбой у IT-поставщика', title: 'Система отправки грузов не отвечает',
        situation: 'Платформа внешнего поставщика не работает. Отдел логистики не может запланировать рейсы.',
        cost: 'Дополнительная ручная работа, задержки и потеря выручки, пока сервис недоступен.',
        question: 'Предусмотрены ли перерывы по вине внешних поставщиков? Для каких поставщиков и событий и с какими лимитами?' },
    ],
  },
  en: {
    title: 'What happens when operations stop?',
    intro: 'Choose a scenario to see how it might affect your business and what to check before choosing a policy.',
    labels: ['What happens', 'What it might cost', 'What to check in the quote'],
    note: 'Illustrative scenarios, not actual claims. Cover depends on the policy terms, exclusions, limits and deductible.',
    extra: 'Other cyber risks',
    scenarios: [
      { tab: 'Ransomware', title: 'The warehouse can no longer issue invoices',
        situation: 'A distributor’s invoicing system goes offline. The team cannot prepare the paperwork needed to dispatch orders.',
        cost: 'IT investigation, system restoration and losses from orders the company cannot fulfil.',
        question: 'Does the quote include data restoration and business interruption? When does the interruption period start and what limit applies?' },
      { tab: 'Data breach', title: 'A laptop containing customer data is stolen',
        situation: 'The company needs to establish what data was on the device and whether anyone could have accessed it.',
        cost: 'Technical investigation, legal advice and notifications, if required.',
        question: 'How does the policy treat lost devices, notification expenses and potential claims from affected individuals?' },
      { tab: 'IT supplier outage', title: 'The dispatch system stops responding',
        situation: 'A platform hosted by an external provider goes down. The logistics team can no longer schedule deliveries.',
        cost: 'Extra manual work, delays and lost revenue while the service is unavailable.',
        question: 'Does the quote address interruptions at external providers? Which providers and events are included, and what limits apply?' },
    ],
  },
};

export function CyberIncidentExplorer({ lang, risks }: { lang: Language; risks: CyberItem[] }) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const id = useId();
  const c = copy[lang];

  function onTabKey(event: React.KeyboardEvent<HTMLButtonElement>, current: number) {
    const last = scenarios.length - 1;
    let next = current;
    switch (event.key) {
      case 'ArrowRight': next = current === last ? 0 : current + 1; break;
      case 'ArrowLeft': next = current === 0 ? last : current - 1; break;
      case 'Home': next = 0; break;
      case 'End': next = last; break;
      default: return;
    }
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className="cy-section cy-field" aria-labelledby="cyber-risks-title">
      <div className="cy-wrap">
        <div className="cy-head"><h2 id="cyber-risks-title">{c.title}</h2><p>{c.intro}</p></div>
        <div className="cy-field__surface">
          <div className="cy-field__switch" role="tablist" aria-labelledby="cyber-risks-title">
            {scenarios.map(({ key }, i) => (
              <button key={key} ref={node => { tabs.current[i] = node; }}
                type="button" role="tab" id={id + '-tab-' + key} aria-selected={selected === i}
                aria-controls={id + '-panel-' + key} tabIndex={selected === i ? 0 : -1}
                onClick={() => setSelected(i)} onKeyDown={e => onTabKey(e, i)}>{c.scenarios[i].tab}</button>
            ))}
          </div>
          {scenarios.map(({ key, image }, i) => {
            const story = c.scenarios[i];
            return (
              <div key={key} role="tabpanel" className="cy-field__panel" id={id + '-panel-' + key}
                aria-labelledby={id + '-tab-' + key} hidden={selected !== i} tabIndex={0}>
                <figure className="cy-field__frame">
                  {selected === i && <img src={'/images/cyber-premium/' + image + '.jpg'}
                    alt={sceneAlt[lang][i]} width={[740,1100,631][i]} height={[1110,825,1110][i]} loading="lazy" decoding="async" />}
                </figure>
                <div className="cy-field__story">
                  <h3>{story.title}</h3>
                  <dl>{[story.situation, story.cost, story.question].map((line, j) => (
                    <div key={c.labels[j]}><dt>{c.labels[j]}</dt><dd>{line}</dd></div>
                  ))}</dl>
                </div>
              </div>
            );
          })}
        </div>
        <p className="cy-field__note">{c.note}</p>
        <details className="cy-field__extra">
          <summary>{c.extra}</summary>
          <div>{risks.filter((_, i) => !scenarios.some(s => s.riskIndex === i)).map(r => (
            <article key={r.title}><h3>{r.title}</h3><p>{r.text}</p></article>
          ))}</div>
        </details>
      </div>
    </section>
  );
}
