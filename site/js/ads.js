/* Ads. Website: Google AdSense. Android app: AdMob (native). Ads are only shown in grown-up areas and on the course map in standard mode,
   never inside lessons, missions or quizzes, and never to Calm mode learners. All requests are tagged as child-directed (age treatment "child"). */
(function(){
 var NATIVE=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
 var site={},loaded=false,nativeReady=false,bannerUp=false;
 var TEST_BANNER="ca-app-pub-3940256099942544/6300978111";
 function webOk(){return !NATIVE&&site.adsEnabled&&/^ca-pub-\d+$/.test(site.adsenseClient||"")&&/^\d+$/.test(site.adsenseSlot||"")}
 function loadScript(){if(loaded)return;loaded=true;var s=document.createElement("script");s.async=true;s.crossOrigin="anonymous";
  s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+encodeURIComponent(site.adsenseClient);document.head.appendChild(s)}
 function admob(){return window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.AdMob}
 window.Ads={
  isNative:NATIVE,
  init:function(s){site=s||{};if(webOk())loadScript()},
  /* put an ad into a container element (website only) */
  slot:function(box){
   if(!webOk()||!box)return;
   var wrap=document.createElement("div");wrap.className="ad";
   var lab=document.createElement("span");lab.className="small";lab.textContent="Advertisement";wrap.appendChild(lab);
   var ins=document.createElement("ins");ins.className="adsbygoogle";ins.style.display="block";
   ins.setAttribute("data-ad-client",site.adsenseClient);ins.setAttribute("data-ad-slot",site.adsenseSlot);
   ins.setAttribute("data-ad-format","auto");ins.setAttribute("data-full-width-responsive","true");
   ins.setAttribute("data-tag-for-age-treatment","1");
   wrap.appendChild(ins);box.appendChild(wrap);
   try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}},
  /* native banner (Android app) shown only while the grown-ups area is open */
  banner:async function(show){
   var p=admob();if(!NATIVE||!p||!site.adsEnabled)return;
   try{
    if(!nativeReady){await p.initialize({initializeForTesting:!site.admobBannerId,tagForChildDirectedTreatment:true,tagForUnderAgeOfConsent:true,maxAdContentRating:"General"});nativeReady=true}
    if(show&&!bannerUp){bannerUp=true;await p.showBanner({adId:site.admobBannerId||TEST_BANNER,adSize:"ADAPTIVE_BANNER",position:"BOTTOM_CENTER",margin:70,isTesting:!site.admobBannerId})}
    else if(!show&&bannerUp){bannerUp=false;await p.removeBanner()}
   }catch(e){bannerUp=false}}
 };
})();
