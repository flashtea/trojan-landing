/* ── Kurse aus dem Buchungssystem ─ Baustein zum Einfügen ───────────────────
   Unterschied zu den ersten zweiundzwanzig Entwürfen: kein „Diese Woche ab
   Montag", sondern sieben Tage ab dem nächsten Termin. Am Donnerstag vor
   Weihnachten war der alte Plan leer, obwohl ab Montag dreizehn Kurse stehen.

   ladePlan() → {live, von:Date, bis:Date, termine:[{datum:Date, tag:0–6 (0=Mo),
     schluessel:'2026-12-28', zeit:'08:15', ende:'09:30', dauer:75, name, farbe,
     plaetze}]}  — sortiert, nie leer, wirft nie.
   Namen stammen aus fremder Quelle: nur mit textContent einsetzen. */
const PLAN_STAND=[
  [1,'06:00',75,'Performance'],[3,'06:00',75,'Performance'],
  [0,'08:15',75,'FBB/Strength & Power'],[1,'08:15',75,'Performance'],
  [2,'08:15',75,'FBB/Strength & Power'],[4,'08:15',75,'Performance'],
  [5,'08:15',75,'FBB/Strength & Power'],[5,'09:30',75,'Community TeamWOD'],
  [4,'09:45',45,'Mama reloaded'],[2,'10:00',45,'Mama reloaded'],[4,'10:45',45,'Mama reloaded'],
  [2,'16:00',75,'Powercircle'],[4,'16:00',75,'FBB/Strength & Power'],
  [0,'17:15',75,'Powercircle'],[0,'17:15',75,'Performance'],
  [1,'17:15',75,'FBB/Strength & Power'],[2,'17:15',75,'Team-WOD'],
  [3,'17:15',75,'Performance'],[4,'17:15',75,'Hyrox'],
  [0,'18:30',75,'FBB/Strength & Power'],[1,'18:30',75,'Performance'],
  [2,'18:30',75,'Hyrox'],[3,'18:30',75,'FBB'],[3,'18:30',75,'Powercircle']];
const TAGE=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
/* Beschreibungen vom Betreiber; Mama reloaded ist vorläufig. */
const KURSINFO={
 'Performance':{plaetze:'12–16',text:'Crosstraining aus Powerlifting, Weightlifting, Gymnastics, Calisthenics, Strongman und Ausdauer. Die Reize sind nicht willkürlich kombiniert, sondern folgen einer periodisierten Planung.'},
 'FBB/Strength & Power':{plaetze:'16',text:'Muskelaufbau nach festem Schema, kombiniert mit kurzen intensiven Ausdauerblöcken. Kraft und Ausdauer in einer Einheit.'},
 'Powercircle':{plaetze:'24',text:'Airbike, SkiErg, Schlitten, Jump-Box, Battle-Rope, Wallballs im Wechsel. Kurze harte Intervalle, kurze Pausen. Technisch anspruchslos, deshalb auch für Einsteiger geeignet.'},
 'Mama reloaded':{text:'Wiedereinstieg nach der Schwangerschaft. Beckenboden, Rumpf und Kraft in einem Tempo, das sich an den Tag anpasst.',vorlaeufig:true},
 'Hyrox':{plaetze:'24',text:'Vorbereitung auf das Rennformat, das weltweit unter denselben Bedingungen läuft — für Open, Pro, Doubles und Relay. Für jedes Level, vom Einstieg bis zum Wettkampf.'},
 'Team-WOD':{plaetze:'16',text:'Zu zweit mit deinem Trainingsbuddy. Jede Woche ein anderes Workout, Intensität und Schwierigkeitsgrad werden auf euch beide angepasst.'},
 'FBB':{plaetze:'12',text:'Nach dem gemeinsamen Warm-up wählst du Ober- oder Unterkörper, je vier Übungen mit vorgegebenen Sätzen, Wiederholungen und Pausen. Zum Abschluss eine kurze, intensive Belastung.'},
 'Community TeamWOD':{plaetze:'24',text:'Team-Workout in grosser Runde. Jede Woche ein anderes Programm, Intensität und Schwierigkeitsgrad individuell angepasst.'}};
/* Varianten wie „Hyrox Volume" erben den Text des Grundkurses. Alles andere
   bekommt null — dann stehen nur Zeit, Dauer und Plätze da, kein Ersatzsatz. */
const kursInfo=n=>KURSINFO[n]||(/^hyrox\b/i.test(n)?KURSINFO['Hyrox']:null);
async function ladePlan(){
  const z=n=>String(n).padStart(2,'0'), T=d=>`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`;
  const plus=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
  const jetzt=new Date(), heute=plus(jetzt,0);
  const fenster=(liste,live)=>{
    liste=liste.filter(e=>e.name&&e.beginn>jetzt).sort((a,b)=>a.beginn-b.beginn||a.name.localeCompare(b.name,'de'));
    if(!liste.length) return null;
    const von=plus(liste[0].beginn,0), bis=plus(von,7);
    return {live,von,bis:plus(von,6),termine:liste.filter(e=>e.beginn<bis).map(e=>({datum:e.beginn,
      tag:(e.beginn.getDay()+6)%7,schluessel:T(e.beginn),zeit:`${z(e.beginn.getHours())}:${z(e.beginn.getMinutes())}`,
      ende:`${z(e.ende.getHours())}:${z(e.ende.getMinutes())}`,dauer:Math.round((e.ende-e.beginn)/6e4)||75,
      name:e.name,farbe:e.farbe||null,plaetze:e.plaetze||null}))};
  };
  try{
    const ab=new AbortController(), uhr=setTimeout(()=>ab.abort(),6000);
    const r=await fetch(`https://gymkloud.com/api/public/course-event/trojan_performance?from=${T(heute)}T00:00:00.000Z&to=${T(plus(heute,21))}T00:00:00.000Z&groupNames=Kurse`,{signal:ab.signal});
    clearTimeout(uhr); if(!r.ok) throw 0;
    const f=fenster((await r.json()).map(e=>({beginn:new Date(e.startTime),ende:new Date(e.endTime),
      name:(e.course&&e.course.name||'').trim(),farbe:/^#[0-9a-f]{6}$/i.test(e.course&&e.course.color)?e.course.color:null,
      plaetze:e.maxParticipants})),true);
    if(f) return f;
  }catch(_){}
  const l=[]; for(let i=0;i<14;i++){const d=plus(heute,i),t=(d.getDay()+6)%7;
    PLAN_STAND.forEach(([tag,zeit,dauer,name])=>{if(tag!==t)return;const [h,m]=zeit.split(':').map(Number);
      const b=new Date(d.getFullYear(),d.getMonth(),d.getDate(),h,m);l.push({beginn:b,ende:new Date(+b+dauer*6e4),name})})}
  return fenster(l,false);
}
