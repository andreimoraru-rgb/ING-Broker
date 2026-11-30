import React from 'react';
import { Phone, Mail } from 'lucide-react';
import type { Language } from '../translations';
import './cyber-contact.css';
const copy = {
  "ro": {
    "eyebrow": "Consultanță corporate",
    "heading": "Hai să analizăm riscurile",
    "accent": "cyber ale companiei tale.",
    "email": "Solicită ofertă prin e-mail",
    "call": "Sună consultantul",
    "phone": "Telefon",
    "emailLabel": "E-mail",
    "subject": "Solicitare ofertă asigurare cyber",
    "note": "ING Broker intermediază și explică opțiunile disponibile; asigurătorul preia riscul și decide asupra despăgubirii potrivit contractului și legislației aplicabile. Prezentarea este informativă și nu reprezintă ofertă fermă, poliță sau confirmare a acoperirii."
  },
  "ru": {
    "eyebrow": "Корпоративная консультация",
    "heading": "Обсудим киберриски",
    "accent": "вашей компании.",
    "email": "Запросить предложение по email",
    "call": "Позвонить консультанту",
    "phone": "Телефон",
    "emailLabel": "Email",
    "subject": "Запрос предложения по киберстрахованию",
    "note": "ING Broker осуществляет посредничество и разъясняет доступные варианты; страховщик принимает риск и принимает решение о возмещении в соответствии с договором и применимым законодательством. Информация не является обязательным предложением, полисом или подтверждением покрытия."
  },
  "en": {
    "eyebrow": "Corporate consultation",
    "heading": "Let's review the cyber risks",
    "accent": "facing your business.",
    "email": "Request a quote by email",
    "call": "Call an adviser",
    "phone": "Phone",
    "emailLabel": "Email",
    "subject": "Cyber insurance quote request",
    "note": "ING Broker intermediates and explains the available options; the insurer assumes the risk and decides on indemnity in accordance with the contract and applicable legislation. This information is not a binding quote, policy or confirmation of cover."
  }
};
export function CyberContactSection({lang, description}: {lang: Language; description: string}) {
 const c=copy[lang];
 const email='andrei.moraru@ingbroker.md';
 const mailto='mailto:'+email+'?subject='+encodeURIComponent(c.subject);
 return <section id="solicita-oferta" className="cyber-final" aria-labelledby="cyber-contact-title">
  <div className="cyber-final__inner">
   <div className="cyber-final__eyebrow">{c.eyebrow}</div>
   <h2 id="cyber-contact-title">{c.heading}<span>{c.accent}</span></h2>
   <p className="cyber-final__lead">{description}</p>
   <div className="cyber-final__actions">
    <a id="cyber-quote-email" className="cyber-final__button" href={mailto}>{c.email}</a>
    <a className="cyber-final__button cyber-final__button--secondary" href="tel:+37369526003">{c.call}</a>
   </div>
   <div className="cyber-final__contacts">
    <strong className="cyber-final__name">Moraru Andrei</strong>
    <div className="cyber-final__cards">
     <a className="cyber-final__card" href="tel:+37369526003"><span className="cyber-final__icon" aria-hidden="true"><Phone size={23}/></span><span className="cyber-final__copy"><span className="cyber-final__label">{c.phone}</span><span className="cyber-final__value">+37369526003</span></span></a>
     <a className="cyber-final__card" href={'mailto:'+email}><span className="cyber-final__icon" aria-hidden="true"><Mail size={23}/></span><span className="cyber-final__copy"><span className="cyber-final__label">{c.emailLabel}</span><span className="cyber-final__value">{email}</span></span></a>
    </div>
   </div>
   <p className="cyber-final__note">{c.note}</p>
  </div>
 </section>;
}
