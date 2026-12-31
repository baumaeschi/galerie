/* galerie.js – Version 1.7 (30.12.2026) – Galerie-Extras zum Galerie-Baukasten
   ===================================================================
   VERSION – REGEL: jede Änderung an dieser Datei = Version +0.1 (hier oben, in VERSION weiter unten und in der
   Liste), Datum dazu, neuer Eintrag zuoberst. Zählt getrennt vom Baukasten (der hat seine eigene Nummer).
   Lizenz: MIT (siehe LICENSE im Projekt).
   Änderungen:
     1.7  30.12.2026  Videos: Der Player hat von Anfang an seine richtige Grösse, und die Grossansicht ist schon sichtbar, wenn das
                      Video geladen wird (vorher war er beim Blättern kurz 0 Pixel gross, das flackerte). Abgespielt wird erst, wenn
                      das erste Bild da ist. Hinweis: Zeigt Edge ein Video ohne Bild, nur mit Ton, kann es an der Datei liegen: Sie ist
                      dann „gedreht gespeichert“ (oft Hochkant-Videos vom Handy). Abhilfe: aufrecht neu speichern.
     1.6  30.12.2026  Neu auf Wunsch: Beschriftung aus dem Dateinamen, z. B. „Ohrentaucher - © Vorname Name (1/3)“. Nur für Galerien,
                      bei denen es im CSS der Seite eingeschaltet ist (siehe unten). Alle anderen bleiben unverändert.
     1.5  29.12.2026  Pfeile ‹ › und ✕ sind gezeichnete Symbole statt Schriftzeichen und sitzen genau in der Mitte des Kreises
                      (vorher hing die Lage von der Schrift des Geräts ab, die Pfeile sassen etwa 4 px zu tief).
                      Neu einstellbar: KREIS_DECKKRAFT (gleich nach diesem Kommentar).
     1.4  29.12.2026  Handy: Enthält eine Galerie ein Video, sind die Pfeile ‹ › auch bei ihren Fotos sichtbar (vorher nur beim Video).
     1.3  29.12.2026  Ein Video startet auch, wenn man dorthin blättert, jedes Mal von vorne (vorher nur beim Anklicken).
     1.2  29.12.2026  Videos: Führt ein Link zu einer Videodatei (mp4, m4v, webm, mov), zeigt die Grossansicht einen
                      Videoplayer statt eines Bildes. Fotos und Videos lassen sich mischen. Für Bilder ändert sich nichts.
     1.1  23.12.2026  Nur Kommentare allgemein gehalten (für das öffentliche Projekt). Funktion unverändert.
     1.0  23.12.2026  Erste eigene Datei (vorher in jede Seite kopiert). Grossansicht, Vollbild, Zoom, Pfeile am
                      Streifen, Handy: Tippen linkes/rechtes Drittel blättert, keine sichtbaren Pfeile.

   Eine Datei für alle Galerien: wird auf jeder Seite mit
     <script src="https://<konto>.github.io/<projekt>/galerie.js"></script>
   direkt unter der Galerie eingebunden (GitHub Pages; der Galerie-Baukasten schreibt die Zeile selbst). Änderungen
   hier: Datei auf GitHub ersetzen, danach gilt sie für alle Seiten. Browser behalten die Datei etwa 10 Minuten.

   Was das Skript macht
   - Grossansicht mit Weiterblättern: Pfeile ‹ ›, Tastatur ← → und Esc; Klick neben das Bild oder ✕ schliesst.
     Hintergrund deckend schwarz.
   - Handy/Tablet (Finger): keine sichtbaren Pfeile (ausser in Galerien mit Video, siehe unten). Tippen ins linke Drittel = zurück, rechtes Drittel = weiter,
     wischen links/rechts blättert ebenfalls. Doppeltippen im mittleren Drittel vergrössert. Tippen schliesst nie,
     nur ✕.
   - Vollbild-Knopf (nur wenn der Browser Vollbild kann, also nicht auf dem iPhone): Bild füllt den Bildschirm
     so gross wie möglich, ganz sichtbar; Legende liegt unten über dem Bild. Esc beendet zuerst das Vollbild
     (macht der Browser), nochmals Esc schliesst die Grossansicht.
   - Zoom: Scrollrad (zur Mausposition), Spreizen mit zwei Fingern oder auf dem Trackpad (zum Punkt zwischen
     den Fingern), Doppelklick/Doppeltippen (Mitte) = vergrössern, vergrössert überall = wieder ganzes Bild. Vergrössert: mit Maus/Finger
     verschieben, das Bild bleibt in seinem Rahmen. Stufen 1- bis 5-fach (ZMAX). Wischen blättert nur, wenn nicht
     vergrössert. Zurückgesetzt beim Blättern, Schliessen und Vollbild-Wechsel. Die Seite scrollt/zoomt dabei nicht.
   - Videos: <a href="film.mp4"><img src="standbild.webp"></a>. Das Bild im Link ist auch das Standbild im Player.
     Das Video startet, sobald es in der Grossansicht erscheint (angeklickt oder dorthin geblättert), immer von vorne.
     Erst dann wird es geladen; bis das erste Bild da ist, steht das Standbild. Blättern und Schliessen stoppen das Video und das Laden.
     Verweigert der Browser das Abspielen (z. B. Stromsparmodus), bleibt das Standbild mit dem ▶ des Players.
     Beim Video sind Zoom, Wischen und Tippen zum Blättern aus, damit sie die Knöpfe des Players nicht stören; neben
     dem Video (schwarzer Rand) wirken Wischen und Tippen weiter. Deshalb sind in Galerien mit mindestens einem Video die Pfeile ‹ › auch am Handy
     sichtbar, einheitlich bei Videos und Fotos.
     Grösse des Players: zuerst nach dem Standbild (seine Pixel, sonst width/height im Link-Bild, sonst 16:9), dann
     nach dem Video selbst; nie grösser als das Video und nie grösser als der Platz im Fenster.
   - Bildstreifen: zusätzlich Pfeilknöpfe ‹ › am Streifen (am Anfang/Ende ausgeblendet).

   - Beschriftung aus dem Dateinamen (auf Wunsch): Einschalten im CSS der Seite mit  --beschriftung:dateiname;  beim
     Element der Galerie. Fehlt der Eintrag, ist er leer oder steht etwas anderes da: wie bisher nur figcaption und Nummer.
       Muster des Dateinamens: Art_Vorname_Name_JJJJ_MM_TT…  Die zwei Wörter vor dem Datum sind der Fotograf, alles davor
       ist die Art (darf mehrere Wörter haben). Aus Ohrentaucher_Nora_Muster_2026_12_12_01.webp wird
       „Ohrentaucher - © Nora Muster“. Mehrteilige Namen mit Bindestrich schreiben: Hans_von-Muster.
       Passt ein Dateiname nicht, gilt die Beschriftung des ersten Bildes dieser Galerie. Passt auch dieses nicht, steht
       nur die Nummer da. Hat ein Bild eine eigene Legende (figcaption), geht diese vor.
       Im Vollbild zeigt eine solche Galerie keinen Text, auch keine Nummer.

   Welche Galerien es findet
   - jedes Element mit dem Merkmal data-galerie (setzt der Baukasten: "kacheln" oder "streifen"), und
   - zusätzlich das Element direkt vor der Script-Zeile, falls es Bild-Links enthält (falls Drupal das
     Merkmal data-galerie einmal entfernen sollte).
   Mehrere Galerien auf einer Seite: jede bekommt ihre eigene Grossansicht. Steht die Script-Zeile mehrmals auf
   der Seite (z. B. unter jeder Galerie), wird jede Galerie trotzdem nur einmal eingerichtet (Merkmal
   data-galerie-bereit am Element).
   Lädt das Skript nicht (z. B. GitHub nicht erreichbar): die Bilder bleiben sichtbar und ein Klick öffnet das
   Bild wie bisher in neuem Tab. Ältere Seiten mit eingebettetem Skript laufen unabhängig davon weiter.
*/
(function(){
  /* ===== EINSTELLUNG: hier anpassen =====
     Deckkraft des dunklen Kreises hinter allen runden Knöpfen (Pfeile, Schliessen, Vollbild, Pfeile am Bildstreifen).
     Zahl von 0 bis 1, mit Punkt statt Komma: 0.55 = Vorgabe, kleiner = durchsichtiger, grösser = dunkler.
     1 = ganz schwarz; 0 = kein Kreis, nur das weisse Symbol (auf hellen Bildern dann schlecht zu sehen).
     In der Grossansicht ist der Hintergrund schwarz: Dort sieht man den Kreis nur, wo er über einem Bild liegt. */
  var KREIS_DECKKRAFT=0.55;

  var VERSION='1.7';   // gleiche Nummer wie oben; Kontrolle in der Browser-Konsole: galerieBaukasten.version
  var me=document.currentScript;   // diese Script-Zeile (leer, falls der Browser das nicht kennt)

  /* Beim ersten Laden: Funktion zum Einrichten einer Galerie anlegen. Jedes weitere Laden derselben Datei
     auf der Seite benutzt sie nur noch (keine doppelten Tastatur-Handler usw.). */
  if(!window.galerieBaukasten){
    window.galerieBaukasten={version:VERSION,init:init,scan:scan};
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);
  }
  var G=window.galerieBaukasten;
  if(me){var prev=me.previousElementSibling;   // Galerie direkt über der Script-Zeile
    if(prev&&prev.querySelector('a[href] img'))G.init(prev);}
  G.scan();

  /* alle markierten Galerien einrichten (bereits eingerichtete werden in init übersprungen) */
  function scan(){[].forEach.call(document.querySelectorAll('[data-galerie]'),function(g){G.init(g);});}

  /* Eine Galerie einrichten. g = das Element, das die Bild-Links enthält (Kacheln: grid, Streifen: flex). */
  function init(g){
    if(!g||g.getAttribute('data-galerie-bereit'))return;
    var links=[].slice.call(g.querySelectorAll('a[href]')); if(!links.length) return;
    g.setAttribute('data-galerie-bereit','1');
    // Streifen erkennen: Merkmal data-galerie="streifen", sonst (ohne Merkmal) an display:flex
    var mark=g.getAttribute('data-galerie');
    var strip=mark?mark==='streifen':getComputedStyle(g).display==='flex';
    /* Symbole der runden Knöpfe, gezeichnet (SVG) statt als Schriftzeichen: gleiche Lage auf jedem Gerät.
       Zeichenfläche 24 x 24, Mitte = 12/12. btn() setzt sie genau in die Mitte des Kreises. */
    function icon(d){return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" style="display:block;flex:none"><path d="'+d+'"/></svg>';}
    var ICON_ZURUECK=icon('M14.5 6.8L10.1 12l4.4 5.2'),ICON_WEITER=icon('M9.5 6.8L13.9 12l-4.4 5.2'),ICON_ZU=icon('M6.2 6.2l11.6 11.6M17.8 6.2L6.2 17.8');
    // sym = eines der Symbole, css = Lage des Knopfs, label = Name für Screenreader
    function btn(sym,css,label){var b=document.createElement('button');b.type='button';b.innerHTML=sym;b.setAttribute('aria-label',label);
      b.style.cssText='position:absolute;z-index:2;border:0;border-radius:50%;width:44px;height:44px;padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer;background:rgba(0,0,0,'+KREIS_DECKKRAFT+');'+css;return b;}
    /* Pfeilknöpfe am Streifen: blättern um eine Bildbreite; am Anfang/Ende ausgeblendet. */
    if(strip){
      var w=document.createElement('div');w.style.position='relative';g.parentNode.insertBefore(w,g);w.appendChild(g);
      var l=btn(ICON_ZURUECK,'left:6px;top:50%;transform:translateY(-50%);','Zurück'),r=btn(ICON_WEITER,'right:6px;top:50%;transform:translateY(-50%);','Weiter');
      w.appendChild(l);w.appendChild(r);
      var step=function(){var c=g.firstElementChild;return c?c.getBoundingClientRect().width+parseFloat(getComputedStyle(g).columnGap||8):g.clientWidth;};
      l.onclick=function(){g.scrollBy({left:-step(),behavior:'smooth'});};
      r.onclick=function(){g.scrollBy({left:step(),behavior:'smooth'});};
      var upd=function(){l.style.visibility=g.scrollLeft>2?'visible':'hidden';r.style.visibility=g.scrollLeft+g.clientWidth<g.scrollWidth-2?'visible':'hidden';};
      g.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();
    }
    /* Grossansicht */
    // im = Bild, vd = Videoplayer (immer nur eines sichtbar), vid = gerade wird ein Video gezeigt
    var ov,im,vd,cap,cur=0,zr=null,vid=false,lage=null;
    var vb=0,vh=0;        // Breite und Höhe des Videos in Pixeln, für die Grösse des Players
    var warten=false;     // true = Video ist gewählt, spielt aber erst, wenn das erste Bild da ist
    var ausName=false;   // true = Beschriftung aus dem Dateinamen (CSS --beschriftung:dateiname), gesetzt in build()
    function istVideo(a){return /\.(mp4|m4v|webm|mov)$/i.test(a.pathname||'');}
    // Video anhalten und nicht weiter laden
    function stopp(){warten=false;if(!vd.getAttribute('src'))return;vd.pause();vd.removeAttribute('src');vd.removeAttribute('poster');vd.load();}
    /* Abspielen, sobald Bilddaten da sind (canplay). suspend = der Browser lädt von sich aus nicht weiter, bevor abgespielt wird
       (z. B. Datensparen auf dem Handy), dann sofort. */
    function los(){if(!warten)return;warten=false;var pl=vd.play();if(pl&&pl.catch)pl.catch(function(){});}   // catch: Abspielen verweigert oder schon weitergeblättert
    function text(a){var f=a.closest('figure'),fc=f&&f.querySelector('figcaption');return fc?fc.textContent:ausName?(ausDatei(a)||ausDatei(links[0])):'';}
    // „Art - © Vorname Name“ aus dem Dateinamen Art_Vorname_Name_JJJJ_MM_TT…, leer = Name passt nicht zum Muster
    function ausDatei(a){var n=a.pathname.split('/').pop();try{n=decodeURIComponent(n);}catch(_){}
      var m=/^(.+)_([^_]+)_([^_]+)_\d{4}_\d\d_\d\d(?!\d)/.exec(n);
      return m?m[1].replace(/_/g,' ')+' - ©\u00a0'+m[2]+' '+m[3]:'';}
    function show(i){if(zr)zr();cur=(i+links.length)%links.length;var a=links[cur],img=a.querySelector('img');
      stopp();vid=istVideo(a);
      if(vid){im.removeAttribute('src');if(img)vd.poster=img.currentSrc||img.src;vd.setAttribute('aria-label',img&&img.alt||'Video');
        vb=img&&(img.naturalWidth||+img.getAttribute('width'))||0;vh=img&&(img.naturalHeight||+img.getAttribute('height'))||0;if(!vb||!vh){vb=1280;vh=720;}}
      else{im.src=a.href;im.alt=img?img.alt:'';}
      lage();cap.textContent=text(a)+(links.length>1?'  ('+(cur+1)+'/'+links.length+')':'');
      // erst jetzt laden: Grösse und Lage des Players stehen fest. load() direkt aus dem Tippen heraus erlaubt dem iPhone das spätere play()
      if(vid){warten=true;vd.src=a.href;vd.load();}}
    var fsEl=function(){return document.fullscreenElement||document.webkitFullscreenElement;};
    function close(){if(fsEl()===ov){(document.exitFullscreen||document.webkitExitFullscreen).call(document);}if(zr)zr();stopp();ov.style.display='none';document.body.style.overflow='';}
    function key(e){if(ov.style.display==='none'||fsEl()===vd)return;   // Vollbild des Players: Tasten gehören dem Player
      if(e.key==='Escape'&&!fsEl())close();if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1);}
    function build(){
      ausName=getComputedStyle(g).getPropertyValue('--beschriftung').trim()==='dateiname';
      ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:10000;background:#000;display:none;align-items:center;justify-content:center;flex-direction:column;touch-action:none;';
      im=document.createElement('img');im.style.cssText='max-width:94vw;max-height:84vh;object-fit:contain;display:block;margin:0;';
      vd=document.createElement('video');vd.controls=true;vd.preload='auto';vd.playsInline=true;vd.setAttribute('playsinline','');
      vd.addEventListener('error',function(){if(vd.getAttribute('src')){cap.textContent='Dieses Video lässt sich hier nicht abspielen.';lage();}});
      vd.addEventListener('canplay',los);vd.addEventListener('suspend',los);
      vd.addEventListener('loadedmetadata',function(){if(vd.videoWidth&&(vd.videoWidth!==vb||vd.videoHeight!==vh)){vb=vd.videoWidth;vh=vd.videoHeight;lage();}});
      cap=document.createElement('div');cap.style.cssText='color:#ddd;font-size:15px;margin-top:10px;padding:0 60px;text-align:center;position:relative;z-index:1;';
      /* Vollbild: Symbol = vier Ecken (Vollbild an) bzw. nach innen zeigende Ecken (Vollbild aus) */
      var canFs=(document.fullscreenEnabled||document.webkitFullscreenEnabled)&&(ov.requestFullscreen||ov.webkitRequestFullscreen);
      var ICON_ON='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6"/></svg>';
      var ICON_OFF='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6"/></svg>';
      var fs=btn(ICON_ON,'right:62px;top:10px;','Vollbild');
      fs.onclick=function(e){e.stopPropagation();if(fsEl()===ov)(document.exitFullscreen||document.webkitExitFullscreen).call(document);
        else (ov.requestFullscreen||ov.webkitRequestFullscreen).call(ov);};
      // Grösse und Lage von Bild/Video und Legende, je nach Vollbild; das andere Element ist ausgeblendet
      lage=function(){var on=fsEl()===ov,g=on?'width:100vw;height:100vh;max-width:none;max-height:none;object-fit:contain;margin:0;'
                                              :'max-width:94vw;max-height:84vh;object-fit:contain;margin:0;';
        im.style.cssText=g+'display:'+(vid?'none;':'block;');vd.style.cssText=g+(on||!vb?'':'width:min('+vb+'px,94vw,'+(84*vb/vh)+'vh);height:min('+vh+'px,84vh,'+(94*vh/vb)+'vw);')+'display:'+(vid?'block;':'none;');
        // Vollbild: Legende liegt unten über dem Bild, beim Video oben, sonst würde sie die Knöpfe des Players verdecken
        cap.style.cssText=on?'position:absolute;left:0;right:0;'+(vid?'top':'bottom')+':0;color:#fff;font-size:15px;padding:10px '+(vid?'110px':'60px')+';text-align:center;background:rgba(0,0,0,.55);'
                            :'color:#ddd;font-size:15px;margin-top:10px;padding:0 60px;text-align:center;position:relative;z-index:1;';
        if(on&&ausName&&!(vid&&vd.error))cap.style.display='none';   // Vollbild: kein Text (ausser der Meldung, dass das Video nicht geht)
        arrows();};
      var fsChange=function(){var on=fsEl()===ov;fs.innerHTML=on?ICON_OFF:ICON_ON;fs.setAttribute('aria-label',on?'Vollbild beenden':'Vollbild');
        lage();
        zr();};
      document.addEventListener('fullscreenchange',fsChange);document.addEventListener('webkitfullscreenchange',fsChange);
      var x=btn(ICON_ZU,'right:10px;top:10px;','Schliessen'),p=btn(ICON_ZURUECK,'left:10px;top:50%;transform:translateY(-50%);','Zurück'),n=btn(ICON_WEITER,'right:10px;top:50%;transform:translateY(-50%);','Weiter');
      x.onclick=close;p.onclick=function(e){e.stopPropagation();show(cur-1);};n.onclick=function(e){e.stopPropagation();show(cur+1);};
      if(links.length<2){p.style.display=n.style.display='none';}
      /* Touch (Handy/Tablet): Pfeile ‹ › unsichtbar und nicht antippbar, für Screenreader aber weiter
         vorhanden. Stattdessen Tippen ins linke/rechte Drittel bzw. Wischen (siehe up()). Massgebend ist die zuletzt
         benutzte Eingabe: Finger = ausblenden, Maus = wieder zeigen (Geräte mit beidem). Start: grobe Zeigereingabe
         ohne Hover (pointer:coarse) = Touch. */
      var touch=!!(window.matchMedia&&matchMedia('(hover: none) and (pointer: coarse)').matches),lastType='';
      function arrows(){var weg=touch&&!links.some(istVideo);   // Galerie mit Video: Pfeile immer sichtbar
        p.style.opacity=n.style.opacity=weg?'0':'';p.style.pointerEvents=n.style.pointerEvents=weg?'none':'';}
      arrows();
      // Maus: nur Klick auf den schwarzen Rand schliesst (nicht vergrössert). Finger: Tippen schliesst nie, nur ✕.
      ov.onclick=function(e){if(lastType==='mouse'&&e.target===ov&&downTarget===ov&&s===1)close();};
      /* --- Zoom und Verschieben (s = Faktor, tx/ty = Verschiebung in px; Bezug = ungezoomtes Bild „base“) --- */
      var ZMAX=5,s=1,tx=0,ty=0,base=null,ptrs={},pinch=null,drag=null,moved=false,lastTap=0,swipeX=null,wasPinch=false;
      function apply(){im.style.transformOrigin='0 0';im.style.transform=s===1?'':'translate('+tx+'px,'+ty+'px) scale('+s+')';
        im.style.cursor=s>1?'grab':'';}
      zr=function(){s=1;tx=ty=0;base=null;ptrs={};pinch=drag=null;apply();};
      function getBase(){if(!base){var t=im.style.transform;im.style.transform='';base=im.getBoundingClientRect();im.style.transform=t;}return base;}
      function clamp(){var b=getBase();   // Bild bleibt in seinem Rahmen: Ränder nicht über den ungezoomten Rahmen hinein
        tx=Math.min(0,Math.max(b.width*(1-s),tx));ty=Math.min(0,Math.max(b.height*(1-s),ty));if(s===1){tx=ty=0;}}
      function zoomAt(ns,px,py){if(vid)return;var b=getBase();ns=Math.max(1,Math.min(ZMAX,ns));
        var ux=(px-b.left-tx)/s,uy=(py-b.top-ty)/s;tx=px-b.left-ux*ns;ty=py-b.top-uy*ns;s=ns;clamp();apply();}
      ov.addEventListener('wheel',function(e){e.preventDefault();   // Scrollrad / Trackpad-Spreizen (Chrome/Edge: ctrlKey)
        zoomAt(s*Math.exp(-e.deltaY*(e.ctrlKey?0.01:0.0015)),e.clientX,e.clientY);},{passive:false});
      var gs=1;   // Safari auf dem Mac: Trackpad-Spreizen kommt als gesture-Ereignis; auf iPhone/iPad nur Seitenzoom verhindern
      ov.addEventListener('gesturestart',function(e){e.preventDefault();gs=s;});
      ov.addEventListener('gesturechange',function(e){e.preventDefault();if(Object.keys(ptrs).length)return;zoomAt(gs*e.scale,e.clientX||innerWidth/2,e.clientY||innerHeight/2);});
      ov.addEventListener('gestureend',function(e){e.preventDefault();});
      var downTarget=null;   // worauf gedrückt wurde (wegen Pointer-Capture ist das Klickziel danach immer ov)
      ov.addEventListener('pointerdown',function(e){downTarget=e.target;lastType=e.pointerType;moved=false;   // moved zuerst zurücksetzen, sonst schluckt ein altes Ziehen den Klick auf ✕
        var t=e.pointerType!=='mouse';if(t!==touch){touch=t;arrows();}
        if(e.target===vd||e.target.closest('button'))return;   // Player und Knöpfe bekommen ihre Eingaben selbst
        ptrs[e.pointerId]={x:e.clientX,y:e.clientY};try{ov.setPointerCapture(e.pointerId);}catch(_){}
        var ids=Object.keys(ptrs);moved=false;
        if(ids.length===2){var a=ptrs[ids[0]],c=ptrs[ids[1]];pinch={d:Math.hypot(a.x-c.x,a.y-c.y),s:s};drag=null;swipeX=null;wasPinch=true;}
        else if(ids.length===1){drag={x:e.clientX,y:e.clientY,tx:tx,ty:ty};swipeX=e.clientX;wasPinch=false;}});
      ov.addEventListener('pointermove',function(e){if(!ptrs[e.pointerId])return;ptrs[e.pointerId]={x:e.clientX,y:e.clientY};
        var ids=Object.keys(ptrs);
        if(pinch&&ids.length>=2){var a=ptrs[ids[0]],c=ptrs[ids[1]],d=Math.hypot(a.x-c.x,a.y-c.y);moved=true;
          zoomAt(pinch.s*d/pinch.d,(a.x+c.x)/2,(a.y+c.y)/2);}
        else if(drag){var dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>6)moved=true;
          if(s>1){tx=drag.tx+dx;ty=drag.ty+dy;clamp();apply();}}});
      function up(e){if(!ptrs[e.pointerId])return;delete ptrs[e.pointerId];var left=Object.keys(ptrs).length;
        if(pinch&&left<2){pinch=null;if(left===1){var k=Object.keys(ptrs)[0];drag={x:ptrs[k].x,y:ptrs[k].y,tx:tx,ty:ty};}return;}
        if(left)return;
        // Wischen zum Blättern: nur ein Finger, nicht vergrössert, keine Spreizbewegung in diesem Zug
        if(e.pointerType!=='mouse'&&s===1&&!wasPinch&&swipeX!==null&&Math.abs(e.clientX-swipeX)>50){show(cur+(e.clientX<swipeX?1:-1));moved=true;}
        // Finger, kurzes Tippen (nicht gezogen, nicht gespreizt):
        //  nicht vergrössert: linkes Drittel = zurück, rechtes Drittel = weiter (sofort, ganze Höhe);
        //                     mittleres Drittel: Doppeltippen = vergrössern (an der getippten Stelle).
        //  vergrössert: Tippen blättert nicht; Doppeltippen irgendwo = zurück zum ganzen Bild.
        //  Bei nur einem Bild blättert Tippen am Rand nicht.
        if(e.pointerType!=='mouse'){
          if(!moved&&!wasPinch){var third=innerWidth/3,zone=e.clientX<third?-1:e.clientX>2*third?1:0,now=Date.now();
            if(s===1&&zone&&links.length>1){show(cur+zone);lastTap=0;}
            else if(s>1||zone===0){if(now-lastTap<300){toggle(e.clientX,e.clientY);lastTap=0;}else lastTap=now;}}
          moved=true;drag=null;swipeX=null;return;}   // moved: den nachfolgenden click unterdrücken
        // Maus: Doppelklick aufs Bild = vergrössern bzw. zurück (eigene Erkennung: wegen Pointer-Capture
        // meldet der Browser keinen dblclick)
        if(!moved&&downTarget===im){var now=Date.now();if(now-lastTap<300){toggle(e.clientX,e.clientY);lastTap=0;moved=true;}else lastTap=now;}
        drag=null;swipeX=null;}
      ov.addEventListener('pointerup',up);ov.addEventListener('pointercancel',up);
      function toggle(px,py){if(s>1){s=1;tx=ty=0;apply();}else zoomAt(2.5,px,py);}
      im.addEventListener('dragstart',function(e){e.preventDefault();});
      // nach Ziehen/Zoomen keinen Klick auslösen (sonst würde ein Loslassen neben dem Bild die Grossansicht schliessen)
      ov.addEventListener('click',function(e){if(moved){e.stopPropagation();e.preventDefault();moved=false;}},true);
      ov.appendChild(im);ov.appendChild(vd);ov.appendChild(cap);ov.appendChild(x);if(canFs)ov.appendChild(fs);ov.appendChild(p);ov.appendChild(n);document.body.appendChild(ov);
      document.addEventListener('keydown',key);
    }
    links.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();if(!ov)build();ov.style.display='flex';document.body.style.overflow='hidden';show(i);});});
  }
})();
