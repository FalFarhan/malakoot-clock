import{S as e,i as t,r as n}from"./main-mMOv1jfU.js";var r=`https://play.google.com/store/apps/details?id=info.malakoot.clock`,i=`https://apps.apple.com/app/id6840703412`,a=e=>`<div class="store-badges">
  <p class="store-note">${e?`Malakoot Pro is available as an in-app purchase on the App Store and Google Play. Sign in with the same account in the app and on the web to unlock Pro everywhere. Promo codes and granted accounts still work.`:`ملكوت Pro متاح كشراء داخل التطبيق على App Store وGoogle Play. سجّل الدخول بنفس الحساب في التطبيق وعلى الويب لتفعيل Pro في كل مكان. أكواد الإهداء والحسابات الممنوحة ما زالت تعمل.`}</p>
  <div class="store-row">
    <a class="store-badge" href="${i}" rel="noopener" target="_blank">
      <img src="./store-badges/app-store-${e?`en`:`ar`}.svg" alt="${e?`Download on the App Store`:`حمّل من App Store`}" width="150" height="50" />
    </a>
    <a class="store-badge" href="${r}" rel="noopener" target="_blank">
      <img src="./store-badges/google-play-${e?`en`:`ar`}.png" alt="${e?`Get it on Google Play`:`حمّله من Google Play`}" width="168" height="65" />
    </a>
  </div>
</div>`,o=(t,n)=>e()?n:t;function s(r){document.getElementById(`upsell`)?.remove();let i=document.createElement(`div`);i.id=`upsell`,i.className=`upsell-wrap`,i.innerHTML=`<section class="upsell glass" role="dialog" aria-modal="true">
    <div class="up-lock">🔒</div>
    <div class="up-h">${r?`${o(r.ar,r.en)} — `:``}${o(`ميزة Pro`,`a Pro feature`)}</div>
    <p class="up-p">${o(`مزايا ملكوت Pro: الطقس الحي، التكبير العالي، الخريطة النجمية، الكواكب، الكسوف، أداة الظل، حلقة التقويم، والودجت. القبلة (الخط والدرجة والبوصلة) مجانية دائماً.`,`Malakoot Pro: live weather, high zoom, star chart, planets, eclipses, shadow tool, calendar ring and the widget. The qibla (line, degree and compass) is always free.`)}</p>
    ${a(e())}
    <div class="row up-row">
      <button class="chip on" type="button" data-up="buy">${o(`اشترك في Pro من التطبيق`,`Get Pro in the app`)}</button>
      <button class="chip" type="button" data-up="code">🎁 ${o(`لدي كود`,`I have a code`)}</button>
      <button class="chip" type="button" data-up="x">${o(`لاحقاً`,`Later`)}</button>
    </div></section>`,document.body.appendChild(i);let s=()=>i.remove();i.addEventListener(`click`,e=>{let r=e.target.closest(`[data-up]`);if(e.target===i)return s();if(!r||(s(),r.dataset.up===`x`))return;n(!0),t(`account`);let a=document.getElementById(`acc`);a&&(a.open=!0);let o=document.getElementById(r.dataset.up===`code`?`promoCode`:`accBuy`),c=o&&!o.classList.contains(`hidden`)?o:document.getElementById(`promoCode`);setTimeout(()=>{c?.scrollIntoView({block:`center`,behavior:`smooth`}),c instanceof HTMLInputElement&&c.focus()},350)})}export{s as showUpsell};