const banks = [
 {id:"bdo",name:"BDO Unibank, Inc.",category:"Universal Bank",abbr:"BDO",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"bpi",name:"Bank of the Philippine Islands",category:"Universal Bank",abbr:"BPI",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"metrobank",name:"Metropolitan Bank & Trust Company",category:"Universal Bank",abbr:"MB",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"landbank",name:"Land Bank of the Philippines",category:"Universal Bank",abbr:"LB",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"pnb",name:"Philippine National Bank",category:"Universal Bank",abbr:"PNB",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"unionbank",name:"Union Bank of the Philippines",category:"Universal Bank",abbr:"UB",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"chinabank",name:"China Banking Corporation",category:"Universal Bank",abbr:"CBC",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"rcbc",name:"Rizal Commercial Banking Corporation",category:"Universal Bank",abbr:"RCBC",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"security",name:"Security Bank Corporation",category:"Universal Bank",abbr:"SBC",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"eastwest",name:"East West Banking Corporation",category:"Universal Bank",abbr:"EW",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"dbp",name:"Development Bank of the Philippines",category:"Universal Bank",abbr:"DBP",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"aub",name:"Asia United Bank Corporation",category:"Universal Bank",abbr:"AUB",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"bankcommerce",name:"Bank of Commerce",category:"Commercial Bank",abbr:"BOC",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"pbcom",name:"Philippine Bank of Communications",category:"Commercial Bank",abbr:"PBC",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"mayabank",name:"Maya Bank, Inc.",category:"Digital Bank",abbr:"MAYA",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"gotyme",name:"GoTyme Bank Corporation",category:"Digital Bank",abbr:"GT",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"cimb",name:"CIMB Bank Philippines, Inc.",category:"Digital Bank",abbr:"CIMB",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"tonik",name:"Tonik Digital Bank, Inc.",category:"Digital Bank",abbr:"TONIK",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"uno",name:"UNObank, Inc.",category:"Digital Bank",abbr:"UNO",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"seabank",name:"SeaBank Philippines, Inc.",category:"Digital Bank",abbr:"SEA",note:"Starter directory entry. Verify current details with the institution and BSP."},
 {id:"ownbank",name:"OwnBank",category:"Digital Bank",abbr:"OWN",note:"Starter directory entry. Verify current legal name and classification with BSP."}
];
const sampleActivity = [
 {title:"Sample deposit",date:"Demo record · 06 Dec 2026",amount:"+ ₱5,000.00",credit:true,icon:"↓"},
 {title:"Sample online purchase",date:"Demo record · 04 Dec 2026",amount:"− ₱850.00",credit:false,icon:"↗"},
 {title:"Sample transfer",date:"Demo record · 02 Dec 2026",amount:"− ₱1,200.00",credit:false,icon:"⇄"},
 {title:"Sample allowance",date:"Demo record · 30 Nov 2026",amount:"+ ₱2,500.00",credit:true,icon:"↓"}
];
const $ = s => document.querySelector(s);
const favoritesKey = "phbankhub_favorites_v1";
let favorites = loadFavorites();
let selectedCategory = "All";
let previousPage = "banks";
let balancesVisible = true;
function loadFavorites(){try{return JSON.parse(localStorage.getItem(favoritesKey)||"[]")}catch{return []}}
function saveFavorites(){localStorage.setItem(favoritesKey,JSON.stringify(favorites))}
function safeText(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function bankRow(bank){
 const saved=favorites.includes(bank.id);
 return `<article class="bank-row"><div class="bank-logo">${safeText(bank.abbr)}</div><div class="bank-main"><div class="bank-name">${safeText(bank.name)}</div><div class="bank-type">${safeText(bank.category)}</div></div><div class="row-actions"><button class="favorite-button ${saved?"saved":""}" data-favorite="${safeText(bank.id)}" aria-label="${saved?"Remove":"Add"} favorite">${saved?"★":"☆"}</button><button class="small-button" data-detail="${safeText(bank.id)}">Details</button></div></article>`;
}
function activityRow(item){return `<article class="activity-row"><div class="activity-icon">${item.icon}</div><div class="activity-main"><div class="activity-title">${safeText(item.title)}</div><div class="activity-date">${safeText(item.date)}</div></div><div class="activity-amount ${item.credit?"credit":""}">${safeText(item.amount)}</div></article>`}
function renderFeatured(){$("#featuredBanks").innerHTML=banks.slice(0,4).map(bankRow).join("")}
function renderActivity(){$("#recentActivity").innerHTML=sampleActivity.slice(0,3).map(activityRow).join("");$("#allActivity").innerHTML=sampleActivity.map(activityRow).join("")}
function renderFilters(){
 const categories=["All",...new Set(banks.map(b=>b.category))];
 $("#categoryFilters").innerHTML=categories.map(c=>`<button class="filter-button ${selectedCategory===c?"selected":""}" data-category="${safeText(c)}">${safeText(c)}</button>`).join("");
}
function renderBanks(){
 const q=$("#bankSearch").value.trim().toLowerCase();
 const result=banks.filter(b=>(selectedCategory==="All"||b.category===selectedCategory)&&(b.name.toLowerCase().includes(q)||b.category.toLowerCase().includes(q)));
 $("#resultCount").textContent=`${result.length} ${result.length===1?"bank":"banks"} shown · Starter sample directory`;
 $("#bankResults").innerHTML=result.length?result.map(bankRow).join(""):'<p class="muted">No matching banks. Try another search.</p>';
}
function renderFavorites(){
 const result=banks.filter(b=>favorites.includes(b.id));
 $("#favoriteResults").innerHTML=result.length?result.map(bankRow).join(""):'<p class="muted">No favorites yet. Open Banks and tap ☆ to save a bank.</p>';
}
function showPage(page){
 const ids={home:"app",banks:"banksPage",favorites:"favoritesPage",activity:"activityPage",profile:"profilePage",detail:"detailPage"};
 Object.values(ids).forEach(id=>$("#"+id).classList.add("hidden"));
 $("#"+ids[page]).classList.remove("hidden");
 document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.page===page||(page==="favorites"&&n.dataset.page==="banks")));
 if(page==="banks"){renderFilters();renderBanks()}
 if(page==="favorites")renderFavorites();
 window.scrollTo({top:0,behavior:"smooth"});
}
function showDetail(id){
 const b=banks.find(x=>x.id===id);if(!b)return;
 previousPage=document.querySelector(".page:not(.hidden)")?.id==="banksPage"?"banks":"favorites";
 $("#bankDetail").innerHTML=`<article class="detail-card"><div class="detail-logo">${safeText(b.abbr)}</div><p class="eyebrow">DIRECTORY ENTRY</p><h1>${safeText(b.name)}</h1><p class="detail-meta">${safeText(b.category)}</p><div class="detail-note"><strong>Data note</strong><br>${safeText(b.note)}<br><br>No bank code, account access, rates, or live services are provided in this prototype.</div><button class="small-button" style="margin-top:16px" data-favorite="${safeText(b.id)}">${favorites.includes(b.id)?"★ Remove favorite":"☆ Add to favorites"}</button></article>`;
 showPage("detail");
}
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-page]");if(nav)showPage(nav.dataset.page);
 const go=e.target.closest("[data-go]");if(go)showPage(go.dataset.go);
 const filter=e.target.closest("[data-category]");if(filter){selectedCategory=filter.dataset.category;renderFilters();renderBanks()}
 const fav=e.target.closest("[data-favorite]");if(fav){const id=fav.dataset.favorite;favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];saveFavorites();renderFeatured();renderBanks();renderFavorites();if(!$("#detailPage").classList.contains("hidden"))showDetail(id)}
 const detail=e.target.closest("[data-detail]");if(detail)showDetail(detail.dataset.detail);
});
$("#bankSearch").addEventListener("input",renderBanks);
$("#backToBanks").addEventListener("click",()=>showPage(previousPage));
$("#privacyToggle").addEventListener("click",()=>{
 balancesVisible=!balancesVisible;
 document.querySelectorAll("[data-balance]").forEach(el=>el.textContent=balancesVisible?el.dataset.balance:"••••••");
 $("#privacyToggle").textContent=balancesVisible?"◉":"◎";
});
renderFeatured();renderActivity();renderFilters();renderBanks();
if("serviceWorker" in navigator && location.protocol.startsWith("http")){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
