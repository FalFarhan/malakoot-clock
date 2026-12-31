import{D as e,a as t,o as n}from"./main-BfPpDJIH.js";import{i as r,t as i}from"./native-gnLB8ijW.js";var a=`https://play.google.com/store/apps/details?id=info.malakoot.clock`,o=`https://apps.apple.com/app/id6840703412`,s=e=>`<div class="store-badges">
  <p class="store-note">${e?`Malakoot Pro is available as an in-app purchase on the App Store and Google Play. Sign in with the same account in the app and on the web to unlock Pro everywhere. Promo codes and granted accounts still work.`:`ملكوت Pro متاح كشراء داخل التطبيق على App Store وGoogle Play. سجّل الدخول بنفس الحساب في التطبيق وعلى الويب لتفعيل Pro في كل مكان. أكواد الإهداء والحسابات الممنوحة ما زالت تعمل.`}</p>
  <div class="store-row">
    <a class="store-badge" href="${o}" rel="noopener" target="_blank">
      <img src="./store-badges/app-store-${e?`en`:`ar`}.svg" alt="${e?`Download on the App Store`:`حمّل من App Store`}" width="150" height="50" />
    </a>
    <a class="store-badge" href="${a}" rel="noopener" target="_blank">
      <img src="./store-badges/google-play-${e?`en`:`ar`}.png" alt="${e?`Get it on Google Play`:`حمّله من Google Play`}" width="168" height="65" />
    </a>
  </div>
</div>`,c=(t,n)=>e()?n:t;function l(a){document.getElementById(`upsell`)?.remove();let o=document.createElement(`div`);o.id=`upsell`,o.className=`upsell-wrap`,o.innerHTML=`<section class="upsell glass" role="dialog" aria-modal="true">
    <div class="up-lock">🔒</div>
    <div class="up-h">${a?`${c(a.ar,a.en)} — `:``}${c(`ميزة Pro`,`a Pro feature`)}</div>
    <p class="up-p">${c(`مزايا ملكوت Pro: الطقس الحي، التكبير العالي، الخريطة النجمية، الكواكب، الكسوف، أداة الظل، حلقة التقويم، والودجت. الساعة والصلوات والقبلة (الخط والدرجة والبوصلة) والتاريخ الهجري مجانية دائماً.`,`Malakoot Pro: live weather, high zoom, star chart, planets, eclipses, shadow tool, calendar ring and the widget. The clock, prayers, qibla (line, degree and compass) and Hijri date are always free.`)}</p>
    ${r()?``:s(e())}
    <div class="row up-row">
      <button class="chip on" type="button" data-up="buy">${i()?c(`اختر خطة Pro`,`Choose a Pro plan`):c(`اشترك في Pro من التطبيق`,`Get Pro in the app`)}</button>
      <button class="chip" type="button" data-up="code">🎁 ${c(`لدي كود`,`I have a code`)}</button>
      <button class="chip" type="button" data-up="x">${c(`لاحقاً`,`Later`)}</button>
    </div></section>`,document.body.appendChild(o);let l=()=>o.remove();o.addEventListener(`click`,e=>{let r=e.target.closest(`[data-up]`);if(e.target===o)return l();if(!r||(l(),r.dataset.up===`x`))return;t(!0),n(`account`);let i=document.getElementById(`acc`);i&&(i.open=!0);let a=document.getElementById(r.dataset.up===`code`?`promoCode`:`accBuy`),s=a&&!a.classList.contains(`hidden`)?a:document.getElementById(`promoCode`);setTimeout(()=>{s?.scrollIntoView({block:`center`,behavior:`smooth`}),s instanceof HTMLInputElement&&s.focus()},350)})}export{l as showUpsell};