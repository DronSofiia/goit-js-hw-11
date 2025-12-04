import{S as c,a as u,i as n}from"./assets/vendor-wBH-uFy0.js";(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const t of r)if(t.type==="childList")for(const l of t.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function e(r){const t={};return r.integrity&&(t.integrity=r.integrity),r.referrerPolicy&&(t.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?t.credentials="include":r.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function i(r){if(r.ep)return;r.ep=!0;const t=e(r);fetch(r.href,t)}})();const o={gallery:document.querySelector(".gallery"),loader:document.querySelector(".loader"),form:document.querySelector(".form"),input:document.querySelector(".form").elements["search-text"]},f=new c(".gallery a",{captionsData:"alt",captionDelay:250});function d(){o.gallery.innerHTML=""}function m(a){const s=a.map(e=>`
      <li class="gallery-item">
  <div class="gallery-foto">
    <a href="${e.largeImageURL}">
      <img src="${e.webformatURL}" alt="${e.tags}">
    </a>
  </div>

  <ul class="info">
    <li class="gallery-info">
      <span class="gallery-message">Likes</span> ${e.likes}
    </li>
    <li class="gallery-info">
      <span class="gallery-message">Views</span> ${e.views}
    </li>
    <li class="gallery-info">
      <span class="gallery-message">Comments</span> ${e.comments}
    </li>
    <li class="gallery-info">
      <span class="gallery-message">Downloads</span> ${e.downloads}
    </li>
  </ul>
</li>`).join("");o.gallery.insertAdjacentHTML("beforeend",s),f.refresh()}function g(){o.loader.classList.remove("hidden")}function p(){o.loader.classList.add("hidden")}const y="53521476-959e2edb95accc90458c283c4",h="https://pixabay.com/api/";function L(a){return u(h,{params:{key:y,q:a,image_type:"photo",orientation:"horizontal",safesearch:"true"}}).then(e=>e.data).catch(e=>{console.log(e)})}o.form.addEventListener("submit",a=>{a.preventDefault();const s=o.input.value.trim();if(!s){n.error({message:"Please enter a search term!",position:"topRight"});return}d(),g(),L(s).then(e=>{if(e.hits.length===0){n.warning({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}m(e.hits)}).catch(()=>{n.error({message:"Something went wrong. Please try again later.",position:"topRight"})}).finally(()=>{p()})});
//# sourceMappingURL=index.js.map
