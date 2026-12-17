import React, { useId, useRef, useState } from 'react';
import type { Language } from '../translations';
import type { CyberItem } from '../data/cyberCoverageContent';

const scenarios = [
  { key: 'ransomware', riskIndex: 0, image: 'caz-ransomware-depozit' },
  { key: 'data', riskIndex: 2, image: 'caz-laptop-furat' },
  { key: 'supplier', riskIndex: 5, image: 'caz-cloud-logistica' },
] as const;

type ScenarioCopy = { tab: string; title: string; situation: string; cost: string; question: string };
type ExplorerCopy = {
  title: string; intro: string; labels: [string, string, string];
  note: string; extra: string; scenarios: [ScenarioCopy, ScenarioCopy, ScenarioCopy];
};

const copy: Record<Language, ExplorerCopy> = {
  ro: {
    title: 'Ce se întâmplă când activitatea se oprește?',
    intro: 'Alege un scenariu. Vezi ce impact poate avea asupra companiei și ce merită verificat înainte să alegi o poliță.',
    labels: ['Ce se întâmplă', 'Ce costuri pot apărea', 'Ce verifici în ofertă'],
    note: 'Scenarii ilustrative, nu dosare de daună. Acoperirea depinde de condițiile poliței, excluderi, limite și franșiză.',
    extra: 'Alte riscuri cibernetice',
    scenarios: [
      { tab: 'Ransomware', title: 'Depozitul nu mai poate factura',
        situation: 'Sistemul de facturare al unui distribuitor devine indisponibil. Echipa nu poate emite documentele de livrare.',
        cost: 'Investigația IT, restaurarea sistemului și pierderile din comenzile care nu pot fi onorate.',
        question: 'Sunt incluse restaurarea datelor și întreruperea activității? De când se calculează întreruperea și în ce limită?' },
      { tab: 'Scurgere de date', title: 'Un laptop cu date despre clienți este furat',
        situation: 'Compania trebuie să afle ce date erau pe dispozitiv și dacă au putut fi accesate.',
        cost: 'Investigația tehnică, consilierea juridică și notificările, dacă sunt necesare.',
        question: 'Cum tratează polița pierderea dispozitivelor, costurile de notificare și eventualele pretenții ale persoanelor afectate?' },
      { tab: 'Furnizor IT indisponibil', title: 'Sistemul de expediere nu mai răspunde',
        situation: 'Platforma găzduită de un furnizor extern nu funcționează. Echipa de logistică nu mai poate programa cursele.',
        cost: 'Lucru manual suplimentar, întârzieri și venituri pierdute cât timp serviciul rămâne indisponibil.',
        question: 'Sunt incluse întreruperile cauzate de furnizori externi? Care furnizori, ce incidente și ce limite sunt prevăzute?' },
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
                  {selected === i && <img src={'/images/cyber-20261208/' + image + '.webp'}
                    alt="" width={1280} height={720} loading="lazy" decoding="async" />}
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
