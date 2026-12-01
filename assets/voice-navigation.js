(function(){
  'use strict';
  if(window.PortfolioVoiceNavigation)return;
  const pages=[
    ['index.html','עמוד הבית',['בית','דף הבית','עמוד הבית']],
    ['product.html','מנהל מוצר',['ניהול מוצר','מוצר','פרודקט','product management','product','PM']],
    ['project.html','מנהל פרויקט',['ניהול פרויקטים','מנהל פרויקטים','ניהול פרויקט','project management','project manager','PM']],
    ['system.html','מנתח מערכות',['ניתוח מערכות','אפיון מערכות','מנתח','systems analysis','system analysis']],
    ['magic.html','מתכנת MAGIC',['מגיק','מג יק','מג׳יק','magic']],
    ['customer.html','Customer Success',['לקוחות','קסטומר סקסס','קאסטומר סקסס','הצלחת לקוחות','customer success']],
    ['experience.html','ניסיון',['נסיון','ניסיון תעסוקתי']],
    ['projects.html','עבודות ופרויקטים',['פרויקטים','עבודות']],
    ['work-environments.html','סוגי מערכות',['סביבות עבודה']],
    ['education.html','השכלה',['לימודים','קורסים','הכשרות','education','training']],
    ['military.html','שירות צבאי',['צבא','הצבא','צבאי','צבאית','שרות צבאי','צה ל','צהל','שירות ביטחון']],
    ['skills.html','יכולות',['כישורים','יכולות וכישורים']],
    ['advantages.html','היתרונות שלי',['יתרונות']],
    ['contact.html','צור איתי קשר',['יצירת קשר','צור קשר','קשר']],
    ['personal.html','פרטים אישיים',['מידע אישי','קצת על רונן','פרטים איישיים']],
    ['employment.html','העדפות תעסוקה',['העדפות עבודה','העדפות משרה','פרטי חיפוש עבודה','חיפוש עבודה','משרה מבוקשת','תנאי עבודה','job preferences','employment preferences']]
  ];
  const pagePairs=[["index.html","index-en.html","Home"],["product.html","product-en.html","Product Manager"],["project.html","project-en.html","Project Manager"],["system.html","system-en.html","System Analyst"],["magic.html","en-05.html","MAGIC Developer"],["customer.html","en-06.html","Customer Success"],["experience.html","history-en.html","Experience"],["projects.html","role-magic-en.html","Work & Projects"],["work-environments.html","work-environments-en.html","System Types"],["education.html","role-customer-en.html","Education"],["military.html","service-page-en.html","Military Service"],["skills.html","skills-en.html","Skills"],["advantages.html","advantages-en.html","My Advantages"],["contact.html","contact-en.html","Contact Me"],["personal.html","personal-en.html","Personal Details"],["employment.html","employment-en.html","Employment Preferences"]];
  const englishPaths=new Set(pagePairs.map(pair=>pair[1]));
  const canonicalPath=path=>pagePairs.find(pair=>pair[1]===path)?.[0]||path;
  pages.push(...pagePairs.map(([he,en,title])=>{const source=pages.find(page=>page[0]===he);return [en,title,[source[1],...source[2],...(he==='employment.html'?['Job Preferences','Job Search Details']:[])]];}));
  const normalize=s=>String(s||'').toLowerCase().replace(/[\u0591-\u05c7]/g,'').replace(/[^a-z0-9\u05d0-\u05ea ]/g,' ').replace(/מ(?:א)?ג\s*י?\s*ק/g,'magic').replace(/פרוייקט/g,'פרויקט').replace(/נסיון/g,'ניסיון').replace(/בקבילה/g,'בקהילה').replace(/(?:^|\s)(?:עסור|אבור)(?=\s|$)/g,' עבור').replace(/\s+/g,' ').trim();
  const intentions={
    'index.html':['עמוד ראשי','התחלה','חזור לבית','תחזור לבית','מסך ראשי','ראשי'],
    'experience.html':['איפה רונן עבד','איפה הוא עבד','איפה עבד','מקומות עבודה','קריירה','עבר מקצועי','רקע תעסוקתי','ניסיון מקצועי','תפקידים קודמים','תעסוקה'],
    'projects.html':['דוגמאות לדברים שפיתח','דברים שפיתח','מה הוא פיתח','מה רונן פיתח','מה הוא בנה','דוגמאות לעבודות','דוגמאות לפיתוח','פרויקטים שעשה','תיק עבודות','תוצרים','מיזמים'],
    'magic.html':['מתכנת','תכנות','מגיק','magic','מפתח תוכנה','פיתוח תוכנה','פיתוח מערכות','יכולות פיתוח','קוד'],
    'system.html':['מנתח','אפיון','אפיון מערכות','אפיון דרישות','ניתוח דרישות','ניתוח תהליכים','ארכיטקטורה','סיסטם אנליסט'],
    'product.html':['מוצר','אסטרטגיית מוצר','מפת דרכים','רודמאפ','ניהול מוצר','תיעדוף פיצרים','פרודקט מנגר','פרודקט מנג ר'],
    'project.html':['מנהל פרויקטים','ניהול פרויקטים','ניהול פרויקט','ניהול משימות','תכנון פרויקט','לוחות זמנים','פרוגקט מנגר','פרוג קט מנג ר'],
    'customer.html':['שירות לקוחות','הצלחת לקוחות','עבודה עם לקוחות','ניהול לקוחות','קסטומר סקסס','customer success'],
    'education.html':['מה למד','מה הוא למד','איפה למד','לימודים','קורסים','תעודות','הכשרות','הסמכות'],
    'military.html':['צבא','הצבא','איפה שירת','שירות צבאי','שרות צבאי','שירות בצבא','צה ל','צהל','צבאי','שירות ביטחון'],
    'skills.html':['מה הוא יודע לעשות','מה רונן יודע','כישורים','מיומנויות','במה הוא טוב','מסוגל','יכולות'],
    'advantages.html':['למה לבחור בו','למה לבחור ברונן','למה לגייס','מה מייחד','יתרון','יתרונות','הערך שמביא','מה מביא לארגון'],
    'contact.html':['איך לדבר איתו','לדבר עם רונן','לשלוח הודעה','יצירת קשר','טלפון','מייל','אימייל','לפנות לרונן'],
    'work-environments.html':['סוגי מערכות','סביבות עבודה','טכנולוגיות שעבד','באילו מערכות','מערכות שעבד']
  };
  const stem=w=>w.length>4?w.replace(/^[בלהומש](?=[\u05d0-\u05ea]{3})/,''):w;
  const tokens=text=>normalize(text).split(' ').filter(w=>w.length>1&&!['אני','רוצה','תראה','תציג','תפתח','אפשר','את','של','על','לי','הוא','רונן','לראות','נווט','עכשיו','לשם','עמוד','לשונית','בבקשה','תעבור','עבור'].includes(w)).map(w=>({מנתח:'ניתוח',מאפיין:'אפיון'}[w]||w)).map(stem);
  function distance(a,b){const row=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let prev=row[0];row[0]=i;for(let j=1;j<=b.length;j++){const before=row[j];row[j]=Math.min(row[j]+1,row[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));prev=before;}}return row[b.length];}
  function sound(word){return word.replace(/[כקח]/g,'ק').replace(/[טת]/g,'ת').replace(/[סש]/g,'ס').replace(/[אעהוי]/g,'').replace(/(.)\1+/g,'$1');}
  const command=/(?:נו{1,3}ט|תנווט|עבור|תעבור|לך|לכי|קח אותי|העבר אותי|תעביר אותי)\s+(?:עכשיו|לשם|למקום הזה)|(?:פתח|תפתח)\s+(?:את זה|את המקום הזה)/g;
  const moveRequest=/(?:^|\s)(?:go|open|navigate|show|נו{1,3}ט|תנווט|עבור|תעבור|לך|לכי|קח|העבר|תעביר|פתח|תפתח|הצג|תציג|תראה|להגיע|לעבור|להיכנס|לחזור|חזור|תחזור|תלך|ללכת|כנס|תיכנס|תגיע)\s/;
  let dialog,field,status,hookStatus,options,matches,mic,recognition=null,timer,retryTimer,speechTimer,commandTimer;
  let active=false,mode='listen',speaking=false,blocked=false,session='',generation=0,mapPromise,mapDate='',entries=[],lastFocus;
  let microphoneEpoch=0,microphonePermission='unknown',microphoneFailure='';
  let microphoneStream=null,microphonePending=null,voiceContext=null,voiceSource=null,voiceRequest=null,speechRun=0;
  let candidates=[];
  let commandFeedback=null,feedbackTimer=null,feedbackSequence=0;
  function showCommandFeedback(text='מעבד את בקשתך…',busy=true){
    clearTimeout(feedbackTimer);feedbackSequence++;
    if(!commandFeedback){commandFeedback=document.createElement('div');commandFeedback.id='voiceCommandFeedback';commandFeedback.setAttribute('role','status');commandFeedback.setAttribute('aria-live','polite');commandFeedback.style.cssText='position:fixed;right:16px;bottom:84px;z-index:100003;max-width:min(360px,calc(100vw - 32px));box-sizing:border-box;padding:12px 18px;border:1px solid #bcd6ea;border-radius:12px;background:#eef8ff;color:#102235;box-shadow:0 5px 20px #10223525;font:inherit;direction:rtl;pointer-events:none';document.body.appendChild(commandFeedback);}
    commandFeedback.hidden=false;commandFeedback.textContent=text;commandFeedback.dataset.state=busy?'processing':'ready';commandFeedback.setAttribute('aria-busy',String(busy));
    if(status&&active){status.hidden=false;status.textContent=text;}
    if(!busy)feedbackTimer=setTimeout(()=>{if(commandFeedback)commandFeedback.hidden=true;},1600);
  }
  function readyForCommand(){showCommandFeedback('מקשיב לפקודה הבאה',false);}
  window.addEventListener('portfolioNarrationState',event=>{
    if(event.detail==='preparing'){showCommandFeedback('הבקשה התקבלה. מכין את הקראת הדף…');commandFeedback.dataset.kind='reading';}
    else if(event.detail==='fallback')showCommandFeedback('שירות הקול אינו זמין. מתחיל הקראה מובנית בדפדפן…');else if(event.detail==='playing')showCommandFeedback('ההקראה התחילה. אפשר לתת פקודה נוספת',false);
    else if(event.detail==='blocked')showCommandFeedback('הדפדפן חסם את הפעלת הקול. לחצו על כפתור הקראת הדף כדי להתחיל',false);
  });
  function hideCommandFeedback(){clearTimeout(feedbackTimer);feedbackSequence++;if(commandFeedback)commandFeedback.hidden=true;}
  function paintCommandFeedback(){return new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));}
  const captureState={recognition:'idle',error:'',audioStarted:false,speechDetected:false,resultReceived:false,microphoneSignal:false,level:0};
  let diagnosticRun=0,diagnosticBusy=false,diagnosticTimer=null;
  let microphoneMonitor=null,microphoneInput=null,microphoneAnalyser=null;
  function stopMicrophoneMonitor(){clearInterval(microphoneMonitor);microphoneMonitor=null;try{microphoneInput?.disconnect();microphoneAnalyser?.disconnect();}catch{}microphoneInput=null;microphoneAnalyser=null;}
  function monitorMicrophone(){
    stopMicrophoneMonitor();if(!microphoneStream)return;
    const context=primeSharedAudio();if(!context?.createMediaStreamSource||!context?.createAnalyser)return;
    try{
      microphoneInput=context.createMediaStreamSource(microphoneStream);microphoneAnalyser=context.createAnalyser();microphoneAnalyser.fftSize=512;microphoneInput.connect(microphoneAnalyser);
      const values=new Float32Array(512);let frames=0;
      microphoneMonitor=setInterval(()=>{
        if(!microphoneAnalyser||voiceSessionEnded)return;
        microphoneAnalyser.getFloatTimeDomainData(values);const level=Math.sqrt(values.reduce((sum,value)=>sum+value*value,0)/values.length);captureState.level=level;
        const meter=dialog?.querySelector('#voiceMicLevel');if(meter)meter.value=Math.min(1,level*8);
        const indicator=dialog?.querySelector('.voiceIndicator');if(indicator){indicator.style.transform='scale('+Math.min(1.2,1+level*3)+')';indicator.style.opacity=level>.012?'1':'.65';}
        if(!speaking&&!window.__portfolioNarrationOutput?.playing&&level>.012){if(++frames>=3)captureState.microphoneSignal=true;}else frames=0;
      },100);
    }catch{}
  }
  function trackRecognition(rec){
    captureState.recognition='starting';captureState.audioStarted=false;
    rec.onaudiostart=()=>{captureState.audioStarted=true;captureState.recognition='listening';};
    rec.onspeechstart=()=>{captureState.speechDetected=true;};
  }
  function captureFailureMessage(){
    if(['language-not-supported','language-unavailable'].includes(captureState.error))return 'זיהוי דיבור בעברית אינו זמין כרגע בדפדפן הזה. הרשאת מיקרופון לבדה אינה מספיקה. נסו את אותו אתר בגוגל כרום.';
    if(['not-allowed','service-not-allowed'].includes(captureState.error))return 'שירות זיהוי הדיבור חסום או שלא ניתנה לו הרשאה. המיקרופון יכול להיות פתוח ועדיין לא יתקבלו מילים.';
    if(captureState.error==='network')return 'יש תקלה בחיבור לשירות זיהוי הדיבור. הבקשה לא נקלטה. ההאזנה תנסה להתחבר שוב.';
    if(captureState.error==='audio-capture')return 'שירות זיהוי הדיבור לא הצליח לקבל קול מהמיקרופון. בדקו שהמיקרופון הנכון נבחר ושאינו בשימוש בלעדי של יישום אחר.';
    if(captureState.microphoneSignal||captureState.speechDetected)return 'המיקרופון קולט קול, אבל שירות זיהוי הדיבור לא מחזיר מילים לאתר. לא מדובר ביעד שלא נבחר. נסו להפעיל מחדש את ההאזנה, או לפתוח את אותו אתר בגוגל כרום.';
    if(!captureState.audioStarted)return 'המיקרופון קיבל הרשאה, אבל זיהוי הדיבור עדיין לא התחיל לקלוט קול. לחצו על חדש האזנה.';
    return 'לא התקבל קול מזוהה מהמיקרופון. בדקו שהוא אינו מושתק ושהמיקרופון הנכון נבחר, ואז אמרו שוב לאן לעבור.';
  }
  function showMicrophoneHelp(text,manual=''){
    const panel=dialog.querySelector('#voiceDiagnostics');panel.hidden=false;
    panel.querySelector('#voiceDiagnosticMessage').textContent=text;
    panel.querySelector('#voiceManualHelp').hidden=!manual;
    panel.querySelector('#voiceManualInstructions').textContent=manual;
  }
  const permissionHelp='ב־Edge לחצו על המנעול ליד כתובת האתר, פתחו הרשאות לאתר ואפשרו מיקרופון. אם הוא חסום גם ב־Windows, פתחו את הגדרות הגישה למיקרופון בקישור למטה. לאחר השינוי חזרו ולחצו על בדוק מיקרופון.';
  const soundHelp='פתחו את הגדרות הקול בקישור למטה, בחרו קלט ואת המיקרופון שבו אתם מדברים, ובדקו עוצמה והשתקה. סגרו יישום שמשתמש במיקרופון באופן בלעדי, ואז חזרו ולחצו על בדוק עוצמת מיקרופון.';
  async function runMicrophoneCheck(volume=false){
    if(!active||diagnosticBusy)return;
    diagnosticBusy=true;const run=++diagnosticRun;clearTimeout(timer);stopSpeech();
    const checkButton=dialog.querySelector('#voiceCheckMic'),volumeButton=dialog.querySelector('#voiceCheckLevel');checkButton.disabled=true;volumeButton.disabled=true;
    showMicrophoneHelp('בודק את המיקרופון…');dialog.querySelector('#voiceMicMeter').hidden=!volume;
    const valid=()=>active&&run===diagnosticRun&&!voiceSessionEnded;
    try{
      if(!navigator.mediaDevices?.getUserMedia){showMicrophoneHelp('גישה למיקרופון אינה זמינה בדפדפן הזה.','פתחו את האתר בדפדפן מעודכן בחיבור מאובטח.');return;}
      let permission='unknown';try{permission=(await navigator.permissions?.query({name:'microphone'}))?.state||'unknown';}catch{}
      if(!valid())return;
      if(permission==='denied'){showMicrophoneHelp('המיקרופון חסום בהרשאות. האפליקציה אינה יכולה לשנות את ההרשאה בעצמה.',permissionHelp);say('המיקרופון חסום. יש לאפשר גישה למיקרופון בהרשאות האתר או בהגדרות ווינדוס. ההוראות מופיעות בחלון.');return;}
      await microphonePending;if(!valid())return;
      if(!microphoneStream?.getTracks().some(track=>track.kind!=='video'&&track.readyState!=='ended')){
        const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
        if(!valid()){if(continuousMicrophone&&!voiceSessionEnded)adoptMicrophoneStream(stream);else stream.getTracks().forEach(track=>track.stop());return;}
        adoptMicrophoneStream(stream);
      }
      const track=microphoneStream.getAudioTracks?.()[0]||microphoneStream.getTracks()[0];if(track&&track.enabled===false)track.enabled=true;
      monitorMicrophone();
      const supported=Boolean(window.SpeechRecognition||window.webkitSpeechRecognition);
      if(!volume){
        if(!supported){showMicrophoneHelp('המיקרופון נפתח, אך זיהוי דיבור אינו נתמך בדפדפן.','פתחו את אותו אתר בדפדפן שתומך בזיהוי דיבור בעברית.');say('המיקרופון נפתח, אבל הדפדפן אינו תומך בזיהוי דיבור.');return;}
        if(!recognition||['error','idle'].includes(captureState.recognition)){blocked=false;captureState.error='';stopListening();listen();}
        await new Promise(resolve=>setTimeout(resolve,1200));if(!valid())return;
        if(captureState.error){const text=captureFailureMessage();showMicrophoneHelp(text,['not-allowed','service-not-allowed'].includes(captureState.error)?permissionHelp:soundHelp);say(text);}
        else if(captureState.audioStarted){showMicrophoneHelp('המיקרופון נפתח ושירות זיהוי הדיבור התחיל לקלוט קול. אמרו: עבור לעמוד הבית. זיהוי מילים ייבדק כשאתם מדברים.');say('המיקרופון פתוח וזיהוי הדיבור התחיל לקלוט. אמרו עבור לעמוד הבית.');}
        else{showMicrophoneHelp('המיקרופון נפתח. ההאזנה חודשה, אך שירות זיהוי הדיבור עדיין לא אישר קליטת קול. נסו לדבר; אם אין תגובה, בדקו את עוצמת המיקרופון.',soundHelp);say('המיקרופון נפתח וההאזנה חודשה. יש לבדוק גם את עוצמת הקול.');}
        return;
      }
      if(!microphoneAnalyser){showMicrophoneHelp('מד עוצמת המיקרופון אינו זמין בדפדפן הזה.',soundHelp);return;}
      captureState.resultReceived=false;showMicrophoneHelp('לאחר ההנחיה הקולית, דברו במשך שש שניות. המד מציג את עוצמת הקול המתקבלת מהמיקרופון.');
      await new Promise(resolve=>say('אמרו כמה מילים לבדיקת עוצמת המיקרופון.',resolve));if(!valid())return;
      showMicrophoneHelp('דברו כעת במשך שש שניות. המד מציג את עוצמת הקול המתקבלת מהמיקרופון.');let peak=0,samples=0;
      await new Promise(resolve=>{
        const began=Date.now();diagnosticTimer=setInterval(()=>{
          if(!valid()){clearInterval(diagnosticTimer);resolve();return;}
          if(!speaking){peak=Math.max(peak,captureState.level);samples++;}
          if(Date.now()-began>=6000){clearInterval(diagnosticTimer);resolve();}
        },100);
      });if(!valid())return;
      if(!samples||peak<.012){const text='לא התקבל קול ברור בבדיקה. ניסיתי לחדש את ההאזנה; יש לבדוק בחירת מיקרופון, השתקה ועוצמת קלט.';blocked=false;stopListening();listen();showMicrophoneHelp(text,soundHelp);say(text);}
      else{const text=captureState.resultReceived?'עוצמת המיקרופון מספיקה ונקלטו מילים בזיהוי הדיבור.':'נקלט קול מהמיקרופון. עדיין לא נקלטו מילים בזיהוי הדיבור; ייתכן שהתקלה בשירות הזיהוי.';showMicrophoneHelp(text,captureState.resultReceived?'':'אם הדיבור אינו מזוהה גם אחרי חדש האזנה, נסו לפתוח את אותו אתר בדפדפן אחר.');say(text);}
    }catch(error){if(valid()){const denied=['NotAllowedError','SecurityError'].includes(error.name);const text=denied?'לא ניתנה גישה למיקרופון.':error.name==='NotFoundError'?'לא נמצא מיקרופון מחובר.':'לא ניתן לפתוח את המיקרופון כרגע.';showMicrophoneHelp(text,denied?permissionHelp:soundHelp);say(text);}}
    finally{if(run===diagnosticRun){diagnosticBusy=false;checkButton.disabled=false;volumeButton.disabled=false;if(active&&!blocked)timer=setTimeout(showChoices,30000);}}
  }
  let promptText='',promptEndedAt=0;
  function isOutputEcho(text){
    const value=normalize(text);if(!value)return false;
    if(mode==='targets'&&!speaking&&Date.now()-promptEndedAt>100){const number=voiceNumber(value);if((number>0&&number<=candidates.length)||matchingCandidates(value).length>0)return false;}
    const output=window.__portfolioNarrationOutput;
    const sources=[];
    if(promptText&&(speaking||Date.now()-promptEndedAt<1200))sources.push(promptText);
    if(output&&!window.__portfolioNarrationPaused&&(output.playing||Date.now()-output.endedAt<1200))sources.push(output.text);
    if(output&&!window.__portfolioNarrationPaused&&(output.playing||Date.now()-output.endedAt<1200))for(const item of window.__portfolioNarrationHistory||[])if(Date.now()-item.at<10000)sources.push(item.text);
    return sources.some(source=>{
      const spoken=normalize(source);if(!spoken)return false;if((' '+spoken+' ').includes(' '+value+' '))return true;
      const wanted=value.split(' '),heard=spoken.split(' ');if(wanted.length<4)return false;
      for(let start=0;start<=heard.length-wanted.length;start++){let matched=0;for(let i=0;i<wanted.length;i++)if(wanted[i]===heard[start+i]||(wanted[i].length>=4&&heard[start+i].length>=4&&distance(wanted[i],heard[start+i])<=1))matched++;if(matched/wanted.length>=.85)return true;}
      return false;
    });
  }
  let draft='';try{draft=sessionStorage.getItem('portfolioVoiceDraft')||'';}catch{}
  let voiceSessionEnded=false,reconnectAttempts=0;
  try{voiceSessionEnded=sessionStorage.getItem('portfolioVoiceSessionEnded')==='1';}catch{}
  let continuousMicrophone=false;
  try{continuousMicrophone=sessionStorage.getItem('portfolioContinuousMicrophone')==='1';}catch{}
  function rememberContinuousMicrophone(){voiceSessionEnded=false;continuousMicrophone=true;try{sessionStorage.setItem('portfolioContinuousMicrophone','1');sessionStorage.removeItem('portfolioVoiceSessionEnded');}catch{}syncToggle();}
  function resumeContinuousMicrophone(){
    if(!continuousMicrophone||voiceSessionEnded||microphonePermission==='denied')return Promise.resolve();
    return requestMicrophone();
  }
  let wakeRecognition=null,wakeTimer=null,wakeCommandTimer=null,wakePermission=false;
  function stopWakeListening(){clearTimeout(wakeTimer);clearTimeout(wakeCommandTimer);if(wakeRecognition){const rec=wakeRecognition;wakeRecognition=null;rec.onend=null;rec.onresult=null;rec.onerror=null;try{rec.abort();}catch{}}}
  function startRecognition(rec){
    trackRecognition(rec);if('processLocally' in rec)rec.processLocally=false;
    const track=microphoneStream?.getAudioTracks().find(track=>track.readyState==='live');
    if(track){try{rec.start(track);captureState.input='microphone-track';return;}catch(error){if(!['TypeError','NotSupportedError'].includes(error.name))throw error;}}
    rec.start();captureState.input='default-microphone';
  }
  function startWakeListening(){
    syncToggle();
    if(active||voiceSessionEnded||!continuousMicrophone||!wakePermission||wakeRecognition)return;
    const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Speech)return;
    const rec=new Speech();wakeRecognition=rec;rec.lang='he-IL';rec.continuous=true;rec.interimResults=true;
    rec.onresult=event=>{
      if(active||wakeRecognition!==rec)return;
      const reading=document.querySelector('#pageReadButton[data-reading="1"],#englishPageReadButton[data-reading="1"]');
      for(let i=event.resultIndex||0;i<event.results.length;i++){
        clearTimeout(wakeCommandTimer);
        const text=normalize(event.results[i][0].transcript);
        if(!event.results[i].isFinal){
          if(!isOutputEcho(text)&&isReadPageRequest(text)){wakeCommandTimer=setTimeout(()=>{if(!active&&wakeRecognition===rec&&!voiceSessionEnded)readCurrentPage();},300);}else if(!isOutputEcho(text)&&continuousMicrophone&&hasCommand(text)&&resolve(text).length===1){
            wakeCommandTimer=setTimeout(()=>{if(!active&&wakeRecognition===rec&&!voiceSessionEnded)open(text);},450);
          }
          continue;
        }if(isOutputEcho(text))continue;captureState.resultReceived=true;captureState.error='';
        if(isFinishVoiceRequest(text)){showCommandFeedback('לסיום ההאזנה יש ללחוץ על סיים ניווט קולי',false);return;}
        if(handleAdjacentPageRequest(text))return;if(handleRestartNarration(text))return;if(handleBackRequest(text))return; if(handlePageTopRequest(text))return;
        reconnectAttempts=0;
        if(handlePauseNarration(text))return;
        if(stopCurrentNarration(text))return;
        if(handleNarrationCommand(text))return;
        if(isReadPageRequest(text)){readCurrentPage();return;}
        if(/(?:אל|לא)\s+(?:תפעיל|הפעל|להפעיל|תעבור|עבור|לך|תפתח|פתח|נווט|תנווט|להגיע|לעבור)/.test(text))continue;
        if(/^(?:(?:הפעל|תפעיל|הפעילי|תפעילי|פתח|תפתח)\s+(?:את\s+)?)?(?:ה)?ניווט\s+(?:ה)?קולי$|^(?:open |start )?voice navigation$/.test(text)){
          stopWakeListening();open();return;
        }
        if(continuousMicrophone&&hasCommand(text)){open(text);return;}
      }
    };
    rec.onstart=()=>{captureState.recognition='started';if(commandFeedback?.dataset.state==='processing'&&commandFeedback?.dataset.kind==='navigation'&&!active)readyForCommand();};
    rec.onend=()=>{if(wakeRecognition===rec){wakeRecognition=null;if(!active&&wakePermission)wakeTimer=setTimeout(startWakeListening,200);}};
    rec.onerror=event=>{if(wakeRecognition!==rec)return;captureState.error=event.error;captureState.recognition='error';stopWakeListening();if(['not-allowed','service-not-allowed','language-not-supported','language-unavailable'].includes(event.error)){wakePermission=false;showCommandFeedback(captureFailureMessage(),false);if(!['language-not-supported','language-unavailable'].includes(event.error)&&microphonePermission!=='denied'&&!voiceSessionEnded)wakeTimer=setTimeout(checkWakePermission,2000);return;}if(!voiceSessionEnded&&wakePermission){const delay=Math.min(10000,700*Math.pow(2,Math.min(reconnectAttempts++,4)));wakeTimer=setTimeout(()=>active?listen():startWakeListening(),delay);}};
    try{startRecognition(rec);const button=document.getElementById('site_voice_nevegation');if(button)button.title='המיקרופון מאזין לפקודות קוליות עד לסיום מפורש';}catch(error){stopWakeListening();if(!voiceSessionEnded&&wakePermission)wakeTimer=setTimeout(startWakeListening,error.name==='InvalidStateError'?250:1000);}
  }
  async function checkWakePermission(){
    if(voiceSessionEnded||!continuousMicrophone)return;
    const restore=async()=>{await resumeContinuousMicrophone();if(!voiceSessionEnded)startWakeListening();};
    try{
      if(!navigator.permissions?.query)throw new Error('Microphone permission query unavailable');
      const permission=await navigator.permissions.query({name:'microphone'});
      microphonePermission=permission.state;wakePermission=permission.state==='granted';if(wakePermission)await restore();
      permission.onchange=()=>{microphonePermission=permission.state;wakePermission=permission.state==='granted';if(wakePermission){blocked=false;captureState.error='';restore().then(()=>{if(active)listen();});}else{stopListening();stopWakeListening();if(permission.state==='denied')microphoneProblem({name:'NotAllowedError'});}};
    }catch{if(continuousMicrophone&&!voiceSessionEnded){wakePermission=true;await restore();}}
  }
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!voiceSessionEnded&&continuousMicrophone)checkWakePermission().then(()=>{if(active&&!blocked)listen();});});
  window.addEventListener('pagehide',stopWakeListening);
  window.addEventListener('pageshow',()=>{if(!voiceSessionEnded)checkWakePermission();});
  checkWakePermission();
  function saveDraft(value){draft=String(value||'').slice(0,1500);if(field)field.value=draft;try{sessionStorage.setItem('portfolioVoiceDraft',draft);}catch{}}
  const day=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jerusalem',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const currentPage=()=>location.pathname.split('/').pop()||'index.html';
  const mapVersion=10;
  function sectionAliases(title){
    const text=normalize(title),aliases=[];
    const groups=[
      [/אזורי עבודה|preferred work locations/i,['מיקום עבודה','מיקום משרה','אזור עבודה','מקומות עבודה מועדפים','איפה לעבוד','work locations','location preferences']],
      [/מתכונת עבודה|work arrangement/i,['עבודה מהבית','עבודה מרחוק','היברידי','היברידית','משרד','מיקור חוץ','אאוטסורסינג','אוטסורסינג','outsourcing','hybrid','remote work','office work']],
      [/דרגת תפקיד|role level/i,['דרגות תפקיד','דרגת משרה','רמת תפקיד','ג׳וניור','גוניור','מיד לבל','סניור','ראש צוות','hands on','הנדס און','seniority','junior','mid level','senior','team lead']],
      [/היקף משרה|employment scope/i,['משרה מלאה','משרה זמנית','לפי שעות','היקף עבודה','full time','temporary','hourly']],
      [/פרטי חיפוש עבודה|job search details/i,['חיפוש משרה','פרטי משרה','job search']],
      [/טווח אזורי עבודה|regional work range/i,['אשדוד גדרה','תל אביב פתח תקווה','טווח יישובים','יישובים באוטובוס','רשימת יישובים','רשימת ישובים','locality list','ashdod gedera']],
      [/עבודה בירושלים|work in jerusalem/i,['ירושלים','הר חוצבים','ממילא','תחנה מרכזית ירושלים','jerusalem','har hotzvim','mamilla']],
      [/יישובים בקרבת רכבת|localities near railway stations/i,['קרוב לרכבת','ליד רכבת','יישובים ברכבת','ישובים ליד רכבת','הרצליה','אשקלון','שדרות','כפר סילבר','herzliya','ashkelon','sderot','kfar silver','railway locations']],
      [/תחומים מבוקשים|desired roles/i,['תפקידים מבוקשים','סוגי משרות','תחומי תפקיד','desired positions']],
      [/^זמינות$|^availability$/i,['מועד התחלה','התחלת עבודה','זמין','מתי אפשר להתחיל','start date','availability']],
      [/^שפות$|^languages$/i,['ידיעת שפות','רמות שפות','שפות מדוברות','language skills']],
      [/תחביבים|outside work|hobbies/i,['פנאי','תחומי עניין','תחביב','hobbies','interests']],
      [/תאריך לידה|date of birth/i,['יום הולדת','תאריך הלידה','birth date','birthday']],
      [/אימייל|^email$/i,['מייל','דואר אלקטרוני','כתובת מייל','email address']],
      [/טלפון|^phone$/i,['נייד','מספר נייד','מספר טלפון','mobile number']],
      [/מיקוד|postal code/i,['מספר מיקוד','postcode','zip code']],

      [/השכלה|הכשרות|הסמכות|education|training|certifications/,['השכלה','לימודים','הכשרות','education','training']],
      [/חמישה עולמות|5 עולמות/,['חמישה עולמות שמתחברים','חמש עולמות שמתחברים','5 עולמות שמתחברים','חמישה עולמות','חמשת העולמות','עולמות שמתחברים','העולמות המקצועיים','חמישה תחומים שמתחברים']],
      [/^התנדבות(?: בקהילה)?$/,['התנדבות','התנדבות בקהילה','תרומה לקהילה','פעילות קהילתית','עזרה לנזקקים','סיוע לקהילה']],
      [/סוגי פיתוח מערכות/,['סוגי פיתוח','תחומי פיתוח מערכות','דרכי פיתוח','איך מפתח מערכות','סוגי תוכנות שפיתח']],
      [/יתרונות|business functional technical/,['יתרונות','יתרונות שלי','היתרונות שלי','למה לבחור ברונן','מה מייחד אותו']],
      [/^צבא$/,['צבא','צבאי','שרות צבאי','שירות צבאי','צה ל','צהל']]
    ];
    for(const [pattern,words] of groups)if(pattern.test(text))aliases.push(...words);
    return [...new Set(aliases)];
  }
  function refreshCurrentSections(){
    entries=entries.filter(entry=>entry.kind!=='section'||entry.path.split('#')[0]!==currentPage());
    markSections(document).forEach(h=>{if(h.title)entries.push({path:currentPage()+'#'+h.id,title:h.title,kind:'section',aliases:sectionAliases(h.title)});});
  }
  function markSections(root){
    const counts=new Map();
    return [...root.querySelectorAll('main h1,main h2,main h3,main h4,main [data-ai-group-title],main .rdSystemCards article>span,main .professionSkillsHeading,main .skillsHeaderTitle,main [data-voice-title]')].filter(h=>!h.closest('nav,#sharedBottomNavigation,#englishSharedBottom,#roleProfessionNavigation,.professionBottomNav,.enRoleNavigation,#centralMilitaryQuickNav')).map(h=>{
      const copy=h.cloneNode(true);copy.querySelectorAll('[aria-hidden="true"],img').forEach(el=>el.remove());
      let title=(h.getAttribute('data-voice-title')||h.getAttribute('data-ai-group-title')||copy.textContent).replace(/\s+/g,' ').trim().slice(0,160);if(h.closest('.soft')&&['יכולות','יכולות וכישורים'].includes(title))title='יכולות וכישורים';const key=normalize(title);
      let hash=2166136261;for(const char of key){hash^=char.charCodeAt(0);hash=Math.imul(hash,16777619);}
      const ordinal=(counts.get(key)||0)+1;counts.set(key,ordinal);
      if(!h.id||/^voice-section-\d+$/.test(h.id))h.id='voice-topic-'+(hash>>>0).toString(36)+(ordinal>1?'-'+ordinal:'');
      return {title,id:h.id};
    });
  }
  function revealHash(){
    if(!location.hash)return;markSections(document);let sectionId;
    try{sectionId=decodeURIComponent(location.hash.slice(1));}catch{return;}
    let target=document.getElementById(sectionId);if(!target||!target.closest('main'))return;
    for(let parent=target;parent&&parent.tagName!=='MAIN';parent=parent.parentElement){
      if(parent.tagName==='DETAILS')parent.open=true;
      if(parent.hidden){parent.hidden=false;if(parent.id)document.querySelectorAll('[aria-controls]').forEach(button=>{if(button.getAttribute('aria-controls')===parent.id)button.setAttribute('aria-expanded','true');});}
    }
    if(!target.getClientRects().length){
      const title=normalize(target.textContent);
      target=[...document.querySelectorAll('main h1,main h2,main h3,main h4,main .professionSkillsHeading,main .skillsHeaderTitle')].find(el=>el.getClientRects().length&&normalize(el.textContent)===title)||target;
    }
    const offset=Math.max(0,...[...document.querySelectorAll('.top,#pageReadTopicControls')].map(el=>['fixed','sticky'].includes(getComputedStyle(el).position)?el.getBoundingClientRect().bottom:0));
    window.scrollTo({top:scrollY+target.getBoundingClientRect().top-offset-20,behavior:'instant'});
    target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(revealHash,700));else setTimeout(revealHash,700);
  window.addEventListener('hashchange',()=>requestAnimationFrame(revealHash));
  function baseMap(){return pages.map(([path,title,aliases])=>({path,title,aliases,kind:'page'}));}
  async function siteMap(){
    const date=day();if(mapPromise&&mapDate===date)return mapPromise;
    mapDate=date;mapPromise=(async()=>{
      try{const cached=JSON.parse(localStorage.getItem('portfolioVoiceMap')||'null');if(cached?.version===mapVersion&&Array.isArray(cached.entries)&&cached.entries.length){entries=cached.entries;refreshCurrentSections();if(cached.date===date)return {entries,remap:false,date};}}catch{}
      const collected=baseMap(),seen=new Set(),pending=[...pages.map(page=>page[0])];let complete=true;
      const primary=new Set(pending);
      if(!pending.includes(currentPage()))pending.push(currentPage());
      async function mapPage(path){
        try{
          let doc;if(path===currentPage())doc=document;else{const response=await fetch('/'+path,{signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();doc=new DOMParser().parseFromString(await response.text(),'text/html');}
          if(!primary.has(path)){const title=(path==='index-en.html'?'Home':doc.querySelector('main h1')?.textContent||doc.title||path).trim().replace(/\s*[|·]\s*.*$/,'');collected.push({path,title,aliases:[],kind:'page'});}
          markSections(doc).forEach(h=>{if(h.title)collected.push({path:path+'#'+h.id,title:h.title,kind:'section',aliases:sectionAliases(h.title)});});
          doc.querySelectorAll('header nav a[href],main a[href],footer a[href],a[hreflang][href]').forEach(link=>{try{const url=new URL(link.getAttribute('href'),location.origin+'/'+path),next=url.pathname.split('/').filter(Boolean).join('/');if(url.origin===location.origin&&next.endsWith('.html')&&/^[a-z0-9.-]+$/i.test(next)&&!seen.has(next)&&!pending.includes(next)&&seen.size+pending.length<80)pending.push(next);}catch{}});
        }catch{if(primary.has(path))complete=false;}finally{const mappedPaths=new Set(collected.map(entry=>entry.path));entries=[...entries.filter(entry=>!mappedPaths.has(entry.path)),...collected];refreshCurrentSections();}
      }
      while(pending.length){const batch=pending.splice(0,6).filter(path=>!seen.has(path));batch.forEach(path=>seen.add(path));await Promise.all(batch.map(mapPage));}
      entries=collected;if(complete)try{localStorage.setItem('portfolioVoiceMap',JSON.stringify({date,version:mapVersion,entries}));}catch{}
      return {entries,remap:true,date};
    })();return mapPromise;
  }
  async function webhook(action,data={}){
    const response=await fetch('/api/voice-navigation',{method:'POST',keepalive:action==='navigate',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,session_id:session,page:currentPage(),date:day(),...data}),signal:AbortSignal.timeout(15000)});
    const result=await response.json();if(!response.ok||!result.ok)throw Error(result.error||'Make unavailable');return result;
  }
  function stopListening(){clearTimeout(retryTimer);clearTimeout(commandTimer);if(recognition){const old=recognition;recognition=null;old.onend=null;old.onresult=null;old.onerror=null;try{old.abort();}catch{}}}
  function hasCommand(text){const value=normalize(text);if(/(?:אל|לא)\s+(?:תעבור|עבור|לך|תפתח|פתח|נווט|תנווט|להגיע|לעבור)/.test(value))return false;command.lastIndex=0;if(command.test(value))return true;return moveRequest.test(value)&&tokens(value).some(word=>!['לך','לכי','קח','אותי','תעביר','העבר','פתח','תפתח','הצג','תציג','תראה','להגיע','לעבור','להיכנס','לחזור'].includes(word));}
  function stopSpeech(){speechRun++;clearTimeout(speechTimer);voiceRequest?.abort();voiceRequest=null;if(voiceSource){voiceSource.onended=null;try{voiceSource.stop();}catch{}voiceSource=null;}window.speechSynthesis?.cancel();speaking=false;}
  function hasLiveMicrophone(){return Boolean(microphoneStream?.getAudioTracks().some(track=>track.readyState==='live'));}
  function adoptMicrophoneStream(stream){
    microphoneStream=stream;microphonePermission='granted';microphoneFailure='';wakePermission=true;blocked=false;captureState.error='';
    for(const track of stream.getAudioTracks()){
      track.addEventListener('ended',()=>{if(microphoneStream===stream&&!voiceSessionEnded&&continuousMicrophone){microphoneStream=null;stopMicrophoneMonitor();captureState.error='audio-capture';captureState.recognition='reconnecting';setTimeout(()=>resumeContinuousMicrophone().then(()=>active?listen():startWakeListening()),700);}});
    }
    monitorMicrophone();if(mic)mic.textContent='חדש האזנה';checkWakePermission().catch(()=>{});
  }
  function microphoneProblem(error){
    const name=error?.name||'UnknownError';
    const message=name==='NotAllowedError'||name==='SecurityError'
      ?'הגישה למיקרופון נחסמה. יש לאפשר מיקרופון בהרשאות האתר. ההפעלה נשמרה ותתחדש לאחר מתן הרשאה.'
      :name==='NotFoundError'||name==='DevicesNotFoundError'
      ?'לא נמצא מיקרופון מחובר. חברו מיקרופון ולחצו על חדש האזנה.'
      :name==='NotReadableError'||name==='TrackStartError'
      ?'לא ניתן לפתוח את המיקרופון. בדקו שהוא מחובר ואינו בשימוש בלעדי של יישום אחר.'
      :name==='UnsupportedError'
      ?'גישה למיקרופון אינה זמינה בדפדפן הזה. פתחו את האתר בחיבור HTTPS ובדפדפן נתמך.'
      :'פתיחת המיקרופון נכשלה זמנית. ניתן לנסות שוב באמצעות חדש האזנה.';
    microphoneFailure=message;captureState.error=['NotAllowedError','SecurityError'].includes(name)?'not-allowed':'audio-capture';captureState.recognition='error';blocked=true;
    if(['NotAllowedError','SecurityError'].includes(name)){microphonePermission='denied';wakePermission=false;}
    if(status)status.textContent=message;showCommandFeedback(message,false);
    if(dialog&&active)showMicrophoneHelp(message,['NotAllowedError','SecurityError'].includes(name)?permissionHelp:soundHelp);
  }
  function requestMicrophone(){
    if(voiceSessionEnded||!continuousMicrophone)return Promise.resolve();
    if(hasLiveMicrophone())return Promise.resolve(microphoneStream);
    if(microphonePending)return microphonePending;
    if(!navigator.mediaDevices?.getUserMedia){microphoneProblem({name:'UnsupportedError'});return Promise.resolve();}
    const epoch=microphoneEpoch;
    captureState.recognition='requesting-microphone';
    microphonePending=navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})
      .then(stream=>{
        if(voiceSessionEnded||!continuousMicrophone||epoch!==microphoneEpoch){stream.getTracks().forEach(track=>track.stop());return;}
        adoptMicrophoneStream(stream);return stream;
      }).catch(error=>{if(!voiceSessionEnded&&continuousMicrophone&&epoch===microphoneEpoch){microphoneProblem(error);checkWakePermission().catch(()=>{});}})
      .finally(()=>{microphonePending=null;if(!voiceSessionEnded&&continuousMicrophone&&hasLiveMicrophone()){if(active)listen();else startWakeListening();}});
    return microphonePending;
  }
  function syncToggle(){const button=document.getElementById('site_voice_nevegation');if(button){const he=document.documentElement.lang!=='en';const running=active||continuousMicrophone;button.textContent=running?(he?'סיים ניווט קולי':'End voice navigation'):(he?'ניווט קולי':'Voice navigation');button.setAttribute('aria-pressed',String(running));}}
  function close({keepMicrophone=true}={}){diagnosticRun++;diagnosticBusy=false;dialog?.querySelectorAll('#voiceCheckMic,#voiceCheckLevel').forEach(button=>button.disabled=false);generation++;active=false;clearTimeout(timer);stopListening();stopSpeech();if(!keepMicrophone){microphoneStream?.getTracks().forEach(track=>track.stop());microphoneStream=null;}if(dialog?.open)dialog.close();syncToggle();lastFocus?.focus();startWakeListening();}
  function isFinishVoiceRequest(text){
    const value=normalize(text);
    if(/(?:אל|לא)\s+(?:תסיים|סיים|סימי|תסגור|סגור|הפסק|תפסיק|עצור|תעצור|כבה)/.test(value))return false;
    return /(?:סיים|סימי|תסיים|תסיימי|סיום|לסיים|סגור|תסגור|הפסק|תפסיק|עצור|תעצור|כבה)\s+(?:את\s+)?(?:ה)?ניווט(?:\s+(?:ה)?קולי)?(?:$|\s)|כבה(?: את)?(?: ה)?מיקרופון|(?:הפסק|תפסיק|עצור|תעצור)\s+(?:להאזין|להקשיב)|(?:סיים|תסיים)\s+(?:את\s+)?(?:ה)?האזנה/.test(value);
  }
  function finishVoiceSession(){
    voiceSessionEnded=true;continuousMicrophone=false;wakePermission=false;microphoneEpoch++;hideCommandFeedback();try{sessionStorage.removeItem('portfolioVoiceTransition');}catch{}stopMicrophoneMonitor();captureState.recognition='ended';
    try{sessionStorage.setItem('portfolioContinuousMicrophone','0');sessionStorage.setItem('portfolioVoiceSessionEnded','1');}catch{}
    readRequestId++;readStartPending=false;saveDraft('');stopWakeListening();
    const reader=document.querySelector('#pageReadButton[data-reading="1"],#englishPageReadButton[data-reading="1"]');if(reader)reader.click();
    close({keepMicrophone:false});syncToggle();
  }
  function spokenClose(text='חלון הניווט נסגר.'){clearTimeout(timer);mode='navigate';say(text,close);}
  function say(text,after){
    stopSpeech();speaking=true;promptText=text;listen();const id=generation,run=speechRun;let finished=false;
    const done=()=>{if(finished||run!==speechRun)return;finished=true;clearTimeout(speechTimer);if(!active||id!==generation)return;speaking=false;promptEndedAt=Date.now();after?.();};
    speechTimer=setTimeout(done,8000);
    const native=()=>{if(!active||run!==speechRun)return;if(!window.speechSynthesis){done();return;}const utterance=new SpeechSynthesisUtterance(text);utterance.lang='he-IL';const voice=window.speechSynthesis.getVoices().find(v=>v.lang.startsWith('he'));if(voice)utterance.voice=voice;utterance.onend=done;utterance.onerror=done;speechTimer=setTimeout(()=>{window.speechSynthesis.cancel();done();},20000);window.speechSynthesis.speak(utterance);};
    if(window.speechSynthesis?.getVoices().some(v=>v.lang.startsWith('he'))||!voiceContext){native();return;}
    voiceRequest=new AbortController();const controller=voiceRequest;const limit=setTimeout(()=>controller.abort(),8000);
    fetch('/api/tts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,language:'he'}),signal:controller.signal}).then(async response=>{if(!response.ok)throw Error();const buffer=await voiceContext.decodeAudioData(await response.arrayBuffer());if(!active||run!==speechRun)return;voiceSource=voiceContext.createBufferSource();voiceSource.buffer=buffer;voiceSource.connect(voiceContext.destination);voiceSource.onended=()=>{voiceSource=null;done();};await voiceContext.resume();voiceSource.start();}).catch(native).finally(()=>{clearTimeout(limit);if(voiceRequest===controller)voiceRequest=null;});
  }
  function listen(){
    if(!active||blocked)return;
    if(microphonePending){microphonePending.then(()=>{if(active)listen();});return;}
    const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!Speech){blocked=true;status.textContent='זיהוי קולי אינו זמין בדפדפן הזה. יש לפתוח את האתר בדפדפן שתומך בזיהוי קולי.';say(status.textContent);return;}
    if(recognition&&recognition.navigationMode===mode)return;
    clearTimeout(retryTimer);if(recognition){const old=recognition;recognition=null;old.onend=null;old.onresult=null;old.onerror=null;try{old.abort();}catch{}}const rec=new Speech();recognition=rec;rec.navigationMode=mode;rec.lang='he-IL';rec.continuous=true;rec.interimResults=true;
    const prefix=['clarify','targets'].includes(mode)?'':field.value.trim(),heard=new Map();
    rec.onstart=()=>{captureState.recognition='started';if(active&&mode!=='navigate'){mic.textContent='חדש האזנה';status.textContent=mode==='choices'?'המיקרופון פעיל ומקשיב לבחירה: 1, 2 או 3':'המיקרופון פעיל ומקשיב. בסיום אמרו ״נווט עכשיו״.';}};
    rec.onresult=e=>{
      if(!active||recognition!==rec)return;let words=[],allFinal=true;
      for(let i=e.resultIndex||0;i<e.results.length;i++){const part=e.results[i][0].transcript;if(isOutputEcho(part)){heard.delete(i);continue;}heard.set(i,part);words.push(part);if(!e.results[i].isFinal)allFinal=false;}
      const spoken=words.join(' ').trim();if(!spoken)return;if(!allFinal&&isReadPageRequest(spoken)){captureState.resultReceived=true;captureState.error='';clearTimeout(commandTimer);commandTimer=setTimeout(()=>{if(active&&recognition===rec&&!voiceSessionEnded)readCurrentPage();},300);return;}captureState.resultReceived=true;captureState.error='';reconnectAttempts=0;
      if(mode==='navigate'){if(!allFinal)return;if(handleVoiceChoice(spoken))return;if(hasCommand(spoken)){generation++;mode='listen';saveDraft(spoken);navigate();}return;}
      if(allFinal&&handleVoiceChoice(spoken))return; if(allFinal&&/(?:אל|לא)\s+(?:תעבור|עבור|לך|תפתח|פתח|נווט|תנווט|להגיע|לעבור)/.test(normalize(spoken)))return;
      if(allFinal&&mode==='listen'&&spoken){saveDraft(spoken);navigate();return;}
      if(mode==='choices'&&!hasCommand(spoken)){if(allFinal)chooseSpoken(spoken);return;}
      if(spoken){saveDraft([prefix,[...heard.values()].join(' ')].filter(Boolean).join(' '));}
      clearTimeout(commandTimer);
      if(hasCommand(field.value)){
        if(allFinal){navigate();return;}
        const captured=field.value,id=generation;
        commandTimer=setTimeout(()=>{if(active&&id===generation&&field.value===captured&&hasCommand(captured)&&resolve(captured).length===1)navigate();},450);
      }
    };
    rec.onerror=e=>{if(!active||recognition!==rec)return;captureState.error=e.error;captureState.recognition='error';stopListening();if(['not-allowed','service-not-allowed','language-not-supported','language-unavailable'].includes(e.error)){blocked=true;clearTimeout(timer);status.textContent=captureFailureMessage();say(status.textContent);if(!['language-not-supported','language-unavailable'].includes(e.error)&&microphonePermission!=='denied'&&!voiceSessionEnded)retryTimer=setTimeout(()=>checkWakePermission().then(()=>{if(active&&!voiceSessionEnded&&microphonePermission==='granted'){blocked=false;listen();}}),2000);}else if(!voiceSessionEnded){blocked=false;const delay=Math.min(10000,700*Math.pow(2,Math.min(reconnectAttempts++,4)));retryTimer=setTimeout(listen,delay);}};
    rec.onend=()=>{if(recognition===rec){recognition=null;if(active&&!speaking&&mode==='listen'&&hasCommand(field.value)){navigate();return;}if(active&&!blocked)retryTimer=setTimeout(listen,150);}};
    try{startRecognition(rec);}catch(error){recognition=null;if(['NotAllowedError','NotSupportedError'].includes(error.name)){blocked=true;status.textContent='לא ניתן להתחיל האזנה. אשרו מיקרופון ונסו שוב.';say(status.textContent);}else if(active&&!voiceSessionEnded)retryTimer=setTimeout(listen,error.name==='InvalidStateError'?250:1000);}
  }
  function begin(reset=true){
    generation++;mode='listen';candidates=[];blocked=false;if(reset)saveDraft('');else saveDraft(draft);matches.replaceChildren();options.hidden=true;clearTimeout(timer);status.textContent='לאן לנווט?';
    say('לאן לנווט?',()=>{listen();timer=setTimeout(showChoices,30000);});
  }
  function showChoices(){if(!active||mode==='navigate')return;if(!captureState.resultReceived||blocked){mode='listen';status.textContent=captureFailureMessage();say(status.textContent,()=>{if(!blocked){listen();timer=setTimeout(showChoices,30000);}});return;}if(field.value.trim()){saveDraft(field.value);navigate();return;}mode='choices';options.hidden=false;status.textContent='לא נקלט יעד לניווט. בחרו אפשרות ואמרו מספר מ־1 עד 3.';say('לא נקלט יעד לניווט. בחרו אחת משלוש אפשרויות ואמרו את המספר. אחת, תתחיל מחדש. שתיים, נווט לפי מה שנאמר. שלוש, סגור ניווט.',()=>{listen();timer=setTimeout(()=>spokenClose('לא נבחרה אפשרות. חלון הניווט נסגר.'),60000);});}
  function voiceNumber(text){
    let value=normalize(text).replace(/^(?:(?:בחר|בחרי|תבחר|תבחרי|בחירה|אני בוחר|אני בוחרת)\s+)?(?:ב?אפשרות\s+)?(?:מספר\s+)?/,'').replace(/\s+בבקשה$/,'').trim();
    value=value.replace(/^(?:(?:choose|select)\s+)?(?:option\s+)?(?:number\s+)?/,'').trim();
    if(/^\d{1,2}$/.test(value))return Number(value);
    const names=[['1','אחת','אחד','ראשונה','ראשון','one','first'],['2','שתיים','שתים','שניים','שנים','שנייה','שניה','שני','two','second'],['3','שלוש','שלושה','שלישית','שלישי','three','third'],['4','ארבע','ארבעה','רביעית','four'],['5','חמש','חמישה','חמישית','five'],['6','שש','שישה','שישית','six'],['7','שבע','שבעה','שביעית','seven'],['8','שמונה','שמינית','eight'],['9','תשע','תשעה','תשיעית','nine'],['10','עשר','עשרה','עשירית','ten'],['אחת עשרה','אחד עשר','eleven'],['שתים עשרה','שתיים עשרה','שנים עשר','twelve'],['שלוש עשרה','שלושה עשר','thirteen'],['ארבע עשרה','ארבעה עשר','fourteen'],['חמש עשרה','חמישה עשר','fifteen'],['שש עשרה','שישה עשר','sixteen']];
    return names.findIndex(group=>group.includes(value))+1;
  }
  function targetPage(target){return pages.find(page=>page[0]===target.path.split('#')[0]);}
  function targetLabel(target){
    const page=targetPage(target),title=page?.[1]||target.path.split('#')[0],english=document.documentElement.lang==='en';
    return target.kind==='page'||!target.path.includes('#')?(english?title+' tab':'לשונית '+title):(english?target.title+' on the '+title+' page':target.title+' בדף '+title);
  }
  function navigationPhrase(value){
    return tokens(normalize(value).replace(/(?:^|\s)(?:בדף|בעמוד|בלשונית|ללשונית|לשונית|ל?דף|ל?עמוד|ל?חלק|ל?נושא|ל?קטע|החלק|חלק|נושא|אפשרות|מספר|בחר|בחרי|תבחר|תבחרי|פתח|תפתח|תציג|הצג|תראה|קח|אותי|page|tab|section|on|in|the|option|choose|select|open|show|go|navigate|to)(?=\s|$)/g,' ')).join(' ');
  }
  function navigationNameScore(text,name){
    const query=navigationPhrase(text),key=navigationPhrase(name);if(!query||!key)return 0;
    if(query===key)return 100+key.split(' ').length;
    const wanted=query.split(' '),available=key.split(' ');if(!wanted.some(word=>word.length>=3))return 0;
    let penalty=0;for(const word of wanted){if(available.includes(word))continue;if(word.length>=3&&available.some(part=>part.startsWith(word)))continue;if(word.length>=4&&available.some(part=>part.length>=4&&distance(word,part)<=1)){penalty+=8;continue;}return 0;}
    return 60+wanted.length*5-penalty;
  }
  function matchingCandidates(text,list=candidates){
    const query=navigationPhrase(text);if(!query)return [];
    const tabRequest=/(?:^|\s)(?:ל?לשונית|טאב|tab)(?:\s|$)/.test(normalize(text));
    const ranked=list.filter(target=>!tabRequest||target.kind==='page'||!target.path.includes('#')).map(target=>{
      const page=targetPage(target),parentNames=page?[page[1],...page[2],...(intentions[canonicalPath(page[0])]||[])]:[],names=[targetLabel(target)];
      if(target.kind==='page'||!target.path.includes('#'))names.push(target.title,...(target.aliases||[]),...(intentions[canonicalPath(target.path.split('#')[0])]||[]));
      else{for(const title of [target.title,...(target.aliases||[])])for(const parent of parentNames)names.push(title+' '+parent);names.push(target.title,...(target.aliases||[]),...parentNames);}
      const score=Math.max(0,...names.map(name=>navigationNameScore(text,name)));
      return {target,score};
    }).filter(item=>item.score>0).sort((a,b)=>b.score-a.score);
    if(!ranked.length)return [];return ranked.filter(item=>item.score===ranked[0].score).map(item=>item.target);
  }
  function chooseNamedCandidate(text,list=candidates){const choices=matchingCandidates(text,list);return choices.length===1?choices[0]:null;}
  function presentTargetChoices(targets,prefix='נמצאו כמה יעדים מתאימים. '){
    if(!targets.length){targets=baseMap().filter(target=>englishPaths.has(target.path)===englishPaths.has(currentPage()));prefix='לא נמצא יעד מתאים לבקשה. אפשר לבחור לשונית מתוך: ';}
    candidates=[...new Map(targets.map(target=>[target.path,target])).values()].slice(0,16);
    mode=candidates.length?'targets':'clarify';matches.replaceChildren();matches.hidden=!candidates.length;
    candidates.forEach((target,index)=>{const button=document.createElement('button');button.type='button';button.textContent=(index+1)+'. '+targetLabel(target);button.addEventListener('click',()=>navigate(target));matches.appendChild(button);});
    status.textContent=candidates.length?prefix+candidates.map((target,index)=>(index+1)+'. '+targetLabel(target)).join('. ')+'. אמרו מספר אפשרות או שם מקום. אפשר גם שם חלקי שמזהה אפשרות אחת.':'לא נמצא יעד מתאים. אמרו שוב את שם הדף או החלק שאליו תרצו לעבור.';
    showCommandFeedback(status.textContent,false);say(status.textContent,listen);
  }
  let lastNarrationCommand='',lastNarrationTime=0;
  function handlePauseNarration(text){
    if(!document.querySelector('#pageReadButton[data-reading="1"],#englishPageReadButton[data-reading="1"]'))return false;
    const value=normalize(text);if(/(?:אל|לא)\s+(?:תשהה|השהה|תעצור|עצור|תמשיך|המשך)/.test(value))return false;
    const pause=/(?:השהה|תשהה|השהייה|השהיה|פאוז|פאוזה|pause)|(?:עצור|תעצור|הפסק|תפסיק)\s+(?:לרגע|רגע|זמנית)/.test(value);
    const resume=/(?:continue reading|continue narration)|(?:המשך|תמשיך|תחזור)\s+(?:את\s+)?(?:ההקראה|הקראה|לקרוא)|resume/.test(value)||(window.__portfolioNarrationPaused&&/^(?:המשך|תמשיך|קדימה)$/.test(value));
    if(!pause&&!resume)return false;window.dispatchEvent(new CustomEvent('portfolioReadPause',{detail:pause}));return true;
  }
  function handleAdjacentPageRequest(text){
    const value=normalize(text);if(/(?:אל|לא|dont|do not)\s+(?:תעבור|עבור|לך|תחזור|חזור|go|open)/.test(value))return false;
    const subject=/(?:^|\s)(?:ל?(?:ה)?עמוד|ל?(?:ה)?דף|ל?(?:ה)?לשונית|page|tab)(?:\s|$)/.test(value);
    const next=/(?:^|\s)(?:ה?בא|ה?באה|next)(?:\s|$)/.test(value),previous=/(?:^|\s)(?:ה?קודם|ה?קודמת|previous|prev)(?:\s|$)/.test(value);
    if(!subject||next===previous)return false;
    const english=document.documentElement.lang==='en',order=pagePairs.map(pair=>pair[english?1:0]),at=order.indexOf(currentPage()),path=order[at+(next?1:-1)];
    if(at<0||!path){showCommandFeedback(next?'זה העמוד האחרון בסדר הלשוניות.':'זה העמוד הראשון בסדר הלשוניות.',false);return true;}
    const reader=document.querySelector('#pageReadButton[data-reading="1"],#englishPageReadButton[data-reading="1"]');if(reader)reader.click();
    readRequestId++;readStartPending=false;saveDraft('');rememberContinuousMicrophone();if(active)close({keepMicrophone:true});
    try{sessionStorage.setItem('portfolioVoiceTransition',JSON.stringify({at:Date.now(),path:'/'+path}));}catch{}
    location.assign('/'+path);return true;
  }
  function handleRestartNarration(text){
    const value=normalize(text);
    if(/(?:אל|לא|dont|do not)\s+(?:תתחיל|התחל|תקרא|תקריא|restart|read)/.test(value))return false;
    const reading=!!document.querySelector('#pageReadButton[data-reading="1"],#englishPageReadButton[data-reading="1"]');
    const again=/מההתחלה|מחדש|restart|from the beginning/.test(value);
    if(!again||(!reading&&!/(?:הקראה|קריאה|קרא|תקרא|תקריא|להקריא|לקרוא|reading|narration)/.test(value)))return false;
    const reader=document.querySelector('#pageReadButton[data-reading="1"],#englishPageReadButton[data-reading="1"]');if(reader)reader.click();
    window.__portfolioReadPosition?.reset?.();window.scrollTo({top:0,behavior:'instant'});readCurrentPage();return true;
  }
  function handleBackRequest(text){
    const value=normalize(text).replace(/(?:^|\s)בבקשה(?:\s|$)/g,' ').trim();
    if(/(?:אל|לא)\s+(?:תחזור|חזור|לך|עבור|תעבור)/.test(value))return false;
    const back=/^(?:חזור|תחזור|לך|עבור|תעבור)?\s*(?:אחורה|בחזרה)$|(?:חזור|תחזור|לך|עבור|תעבור|בחזרה)\s+(?:אל\s+)?ל?(?:ה)?(?:עמוד|דף)\s+(?:ה)?קודם|^(?:go back|back|previous page)$/.test(value);
    if(!back)return false;
    const reader=document.querySelector('#pageReadButton[data-reading="1"],#englishPageReadButton[data-reading="1"]');if(reader)reader.click();
    saveDraft('');rememberContinuousMicrophone();if(active)close({keepMicrophone:true});
    if(history.length>1)history.back();else location.assign(document.documentElement.lang==='en'?'/index-en.html':'/index.html');
    return true;
  }
  function handlePageTopRequest(text){
    const value=normalize(text);
    if(/(?:אל|לא)\s+(?:תעבור|עבור|לך|תחזור|חזור|נווט|תגלול|גלול)/.test(value))return false;
    const top=/(?:תחילת|התחלת|ראש|התחלה של)\s+(?:ה)?(?:עמוד|דף)|(?:עמוד|דף)\s+(?:מההתחלה|בהתחלה)|(?:גלול|תגלול)\s+(?:עד\s+)?(?:למעלה|לראש)|back to top|top of (?:the )?page/.test(value);
    if(!top)return false;
    const reader=document.querySelector('#pageReadButton[data-reading="1"],#englishPageReadButton[data-reading="1"]');
    if(reader)reader.click();
    if(active)close({keepMicrophone:true});
    window.scrollTo({top:0,behavior:'instant'});
    const heading=document.querySelector('main h1');if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}
    window.__portfolioReadPosition?.reset?.();
    return true;
  }
  function handleNarrationCommand(text){
    const reader=document.querySelector('#pageReadButton[data-reading="1"],#englishPageReadButton[data-reading="1"]');if(!reader)return false;
    const value=normalize(text).replace(/(?:^|\s)בבקשה(?:\s|$)/g,' ').trim();
    if(/(?:אל|לא)\s+(?:תעבור|עבור|תדלג|דלג|תחזור|חזור|תתקדם|תמשיך)/.test(value))return false;
    const shortcutNext=/^(?:תתקדם|המשך|תמשיך|קדימה|הבא|בא|next)$/.test(value),shortcutPrevious=/^(?:תחזור|חזור|אחורה|הקודם|קודם|previous)$/.test(value);
    const next=shortcutNext||/(?:^|\s)(?:ה?בא|ה?באה|קדימה|next)(?:\s|$)/.test(value);
    const previous=shortcutPrevious||/(?:^|\s)(?:ה?קודם|ה?קודמת|אחורה|previous|prev)(?:\s|$)/.test(value);
    if(next===previous)return false;
    const subject=/(?:^|\s)(?:ל?(?:ה)?פרק|ל?(?:ה)?נושא|ל?(?:ה)?חלק|ל?(?:ה)?קטע|chapter|topic|section)(?:\s|$)/.test(value);
    const action=/(?:^|\s)(?:עבור|תעבור|העבר|תעביר|דלג|תדלג|המשך|תמשיך|תקדם|תתקדם|לעבור|להתקדם|לחזור|קפוץ|לך|לכי|תחזור|חזור|חזרי|תחזרי|go|skip)(?:\s|$)/.test(value);
    const short=shortcutNext||shortcutPrevious||/^(?:ה?פרק|ה?נושא|ה?חלק|ה?קטע)\s+(?:ה?בא|ה?באה|ה?קודם|ה?קודמת)$/.test(value)||/^(?:קדימה|אחורה|next topic|previous topic)$/.test(value);
    if(!(subject&&(action||short))&&!(action&&/(?:קדימה|אחורה)/.test(value))&&!short)return false;
    const now=Date.now();
    const step=next?1:-1,row=document.getElementById('pageReadTopicControls');
    const button=row?.querySelector('button[data-read-step="'+step+'"]')||[...(row?.querySelectorAll('button')||[])].find(b=>!['pageReadButton','englishPageReadButton'].includes(b.id)&&(step===1?/הנושא הבא|next topic/i:/הנושא הקודם|previous topic/i).test(b.textContent));
    if(!button)return false;lastNarrationCommand=value;lastNarrationTime=now;button.click();return true;
  }
  function primeSharedAudio(){
    const Context=window.AudioContext||window.webkitAudioContext;
    if(Context&&!voiceContext)voiceContext=window.__ronenAudioContext||new Context();
    if(voiceContext){window.__ronenAudioContext=voiceContext;voiceContext.resume().catch(()=>{});}
    return voiceContext;
  }
  document.addEventListener('pointerdown',primeSharedAudio,{once:true,capture:true});
  document.addEventListener('keydown',primeSharedAudio,{once:true,capture:true});
  function stopNarrationRequest(text){
    const value=normalize(text);
    if(/(?:אל|לא)\s+(?:תעצור|עצור|תפסיק|הפסק|להפסיק)/.test(value))return false;
    if(/^(?:השתק|תשתיק|שקט|די לקרוא)$/.test(value))return true;
    if(/^(?:עצור|תעצור|הפסק|תפסיק|עצירה|stop)$/.test(value)&&document.querySelector('#pageReadButton[data-reading="1"],#englishPageReadButton[data-reading="1"]'))return true;
    return /(?:^|\s)(?:עצור|תעצור|תפסיק|הפסק|הפסיק|להפסיק|stop)(?:\s|$)/.test(value)&&/(?:הקראה|קריאה|להקריא|לקרוא|הקול|לדבר|reading|narration)/.test(value);
  }
  let readStartPending=false,readRequestId=0;
  function stopCurrentNarration(text){
    if(!stopNarrationRequest(text))return false;
    readRequestId++;readStartPending=false;
    const reader=document.querySelector('#pageReadButton[data-reading="1"],#englishPageReadButton[data-reading="1"]');
    if(reader)reader.click();return true;
  }
  function isReadPageRequest(text){
    const value=normalize(text);
    if(/(?:אל|לא)\s+(?:תקרא|תקריא|הקרא|קרא|להקריא|תפעיל|השמע)/.test(value))return false;
    if(/\bread(?: this| the)? page\b|\bread aloud\b/.test(value))return true;
    if(/(?:תתחיל|התחל|תתחילי)\s+(?:להקריא|לקרוא)|(?:הפעל|תפעיל|התחל)\s+(?:את\s+)?(?:ה)?הקראה/.test(value))return true;
    const verbs=['הקרא','הקריא','הקראה','הקראת','תקרא','תקריא','קרא','להקריא','השמע','תשמיע','השמיע'];
    const action=value.split(' ').some(word=>verbs.includes(word)||(word.length>=4&&verbs.some(verb=>verb.length>=4&&(distance(word,verb)<=1||sound(word)===sound(verb)))));
    return action&&(value.split(' ').some(word=>/^(?:את)?(?:ל|ה|ת)?(?:דף|עמוד|אתר|תוכן)$/.test(word))||/מה שכתוב|בקול/.test(value));
  }
  async function readCurrentPage(){
    if(readStartPending)return;showCommandFeedback();commandFeedback.dataset.kind='reading';readStartPending=true;const request=++readRequestId;
    if(active){rememberContinuousMicrophone();close({keepMicrophone:true});}
    try{
      await Promise.resolve(microphonePending);
      if(request!==readRequestId)return;
      let reader;for(let attempt=0;attempt<80;attempt++){reader=document.getElementById(document.documentElement.lang==='en'?'englishPageReadButton':'pageReadButton');if(reader)break;await new Promise(resolve=>setTimeout(resolve,50));if(request!==readRequestId)return;}
      if(!reader){showCommandFeedback('לא ניתן להתחיל הקראה כרגע. נסו את כפתור הקראת הדף',false);return;}
      primeSharedAudio();
      if(reader.dataset.reading!=='1')reader.click();showCommandFeedback('הבקשה התקבלה. מכין את הקראת הדף…');const feedback=feedbackSequence;const checkPlayback=setInterval(()=>{if(feedback!==feedbackSequence||voiceSessionEnded){clearInterval(checkPlayback);return;}if((window.__ronenPageSource&&window.__ronenAudioContext?.state==='running')||window.__ronenPageAudio||window.speechSynthesis?.speaking){clearInterval(checkPlayback);readyForCommand();}else if(reader.dataset.reading!=='1'){clearInterval(checkPlayback);showCommandFeedback('ההקראה נעצרה. מקשיב לפקודה הבאה',false);}},100);
    }finally{if(request===readRequestId)readStartPending=false;startWakeListening();}
  }
  function handleVoiceChoice(text){if(handleAdjacentPageRequest(text))return true;if(handleRestartNarration(text))return true;if(handleBackRequest(text))return true;if(handlePageTopRequest(text))return true;if(handlePauseNarration(text))return true;if(isFinishVoiceRequest(text)){showCommandFeedback('לסיום ההאזנה יש ללחוץ על סיים ניווט קולי',false);return true;}if(stopCurrentNarration(text))return true;if(handleNarrationCommand(text))return true;if(isReadPageRequest(text)){readCurrentPage();return true;}const value=normalize(text);if(/סגור(?: את)?(?: ה)?(?:ניווט|חלון)|סגור ניווט/.test(value)){spokenClose();return true;}if(/(?:תתחיל|התחל|תתחילי|להתחיל) מחדש/.test(value)){begin();return true;}const number=voiceNumber(text);if(mode==='targets'){
      if(number>0){const target=candidates[number-1];if(target)navigate(target);else presentTargetChoices(candidates,'המספר אינו ברשימה. האפשרויות הן: ');return true;}
      const narrowed=matchingCandidates(text);
      if(narrowed.length===1){navigate(narrowed[0]);return true;}
      if(narrowed.length>1){presentTargetChoices(narrowed,'השם מתאים לכמה אפשרויות. ');return true;}
      const newTargets=resolve(text);
      if(newTargets.length===1){navigate(newTargets[0]);return true;}
      if(newTargets.length>1){presentTargetChoices(newTargets);return true;}
      presentTargetChoices(candidates,'לא זוהתה אפשרות אחת. אפשר לבחור מתוך: ');return true;
    }if(mode==='choices'&&number>0){chooseSpoken(text);return true;}return false;}
  function chooseSpoken(text){const value=normalize(text);if(/(?:^|\s)(1|אחת|אחד|ראשונה)(?:\s|$)/.test(value))begin();else if(/(?:^|\s)(2|שתיים|שתים|שניים|שנים|שנייה)(?:\s|$)/.test(value))navigate();else if(/(?:^|\s)(3|שלוש|שלושה|שלישית)(?:\s|$)/.test(value))spokenClose();}
  function resolve(text){
    if(!entries.length){try{const cached=JSON.parse(localStorage.getItem('portfolioVoiceMap')||'null');if(cached?.version===mapVersion&&Array.isArray(cached.entries))entries=cached.entries;}catch{}if(!entries.length)entries=baseMap();}
    refreshCurrentSections();
    command.lastIndex=0;const query=normalize(text).replace(command,' ').replace(/(?:^|\s)(?:נו{1,3}ט|תעבור|עבור|לעבור|בבקשה|אל)(?=\s|$)/g,' ').replace(/\s+/g,' ').trim();
    if(/(?:^|\s)(?:ל?עמוד הבית|ל?דף הבית)(?:\s|$)/.test(query)||/^(?:ל?בית)$/.test(query))return [{path:document.documentElement.lang==='en'?'index-en.html':'index.html',title:'עמוד הבית'}];
    if(!query)return [];
    const queryTokens=tokens(query),explicitPage=/(?:^|\s)(?:ל?לשונית|טאב|ל?עמוד|ל?דף|page|tab)\s/.test(query),sectionHints=queryTokens.filter(w=>['קורס','קורסים','השכלה','שכלה','ניסיון','כישורים','כישרורים','יכולות','הכשרה','יתרונות','השירות','השגים'].includes(w));
    const sectionRequest=/(?:^|\s)(?:ל?חלק|ל?נושא|ל?קטע|section|topic)(?:\s|$)/.test(query);
    if(!explicitPage&&!sectionRequest&&['השכלה','שכלה','לימודים','ימודים','הכשרות','כשרות','הסמכות','סמכות','קורסים','קורס','education','training','courses','certifications'].includes(queryTokens.join(' '))){
      const page=pages.find(([path])=>canonicalPath(path)==='education.html'&&englishPaths.has(path)===englishPaths.has(currentPage()));
      const sections=entries.filter(entry=>entry.kind==='section'&&['product.html','project.html','system.html','magic.html','customer.html'].includes(canonicalPath(entry.path.split('#')[0]))&&englishPaths.has(entry.path.split('#')[0])===englishPaths.has(currentPage())&&/השכלה|הכשרות|הסמכות|education|training|certifications/i.test(entry.title));
      sections.sort((a,b)=>pages.findIndex(page=>page[0]===a.path.split('#')[0])-pages.findIndex(page=>page[0]===b.path.split('#')[0]));
      const choices=[...(page?[{path:page[0],title:page[1],aliases:page[2],kind:'page'}]:[]),...sections];
      if(choices.length>1)return [...new Map(choices.map(target=>[target.path,target])).values()].slice(0,10);
    }
    const contextRequest=/(?:^|\s)(?:בדף|בעמוד|in the|on the)(?:\s|$)/.test(query);
    const languageEntries=entries.filter(entry=>englishPaths.has(entry.path.split('#')[0])===englishPaths.has(currentPage()));
    if(contextRequest){const contextual=matchingCandidates(text,languageEntries);if(contextual.length)return contextual;}
    if(!sectionRequest){
      const bareQuery=tokens(query).join(' ');
      const pageExact=pages.filter(([path])=>englishPaths.has(path)===englishPaths.has(currentPage())).filter(([,title,aliases])=>[title,...aliases].some(label=>tokens(label).join(' ')===bareQuery));
      if(pageExact.length===1)return [{path:pageExact[0][0],title:pageExact[0][1],kind:'page'}];
    }
    if(explicitPage){
      const exactPages=pages.filter(([path])=>englishPaths.has(path)===englishPaths.has(currentPage())).flatMap(([path,title,aliases])=>[title,...aliases].map(label=>({path,title,length:normalize(label).length,label:normalize(label)}))).filter(item=>query===item.label||query.endsWith(' '+item.label)).sort((a,b)=>b.length-a.length);
      if(exactPages.length&&(!exactPages[1]||exactPages[0].length>exactPages[1].length||exactPages[0].path===exactPages[1].path))return [{path:exactPages[0].path,title:exactPages[0].title,kind:'page'}];
    }
    if(!sectionRequest&&!contextRequest){
      const partialPages=matchingCandidates(text,baseMap().filter(target=>englishPaths.has(target.path)===englishPaths.has(currentPage()))).filter(target=>[target.title,...(target.aliases||[]),...(intentions[canonicalPath(target.path)]||[])].some(label=>navigationNameScore(text,label)>=65));
      if(partialPages.length)return partialPages;
    }
    const ranked=entries.filter(entry=>englishPaths.has(entry.path.split('#')[0])===englishPaths.has(currentPage())).filter(entry=>!explicitPage||entry.kind==='page').map(entry=>{let score=0;const labels=[entry.title,...(entry.aliases||[]),...(entry.kind==='page'?intentions[canonicalPath(entry.path)]||[]:[])];for(const label of labels)score=Math.max(score,navigationNameScore(text,label));for(const label of labels){const name=normalize(label);if(!name)continue;if(query===name||query==='ל'+name)score=Math.max(score,100+(entry.kind==='page'?10:0));else if(name.length>=3&&query.includes(name))score=Math.max(score,65+Math.min(name.length,25));else{const wanted=tokens(name);if(!wanted.length)continue;let hits=0;for(const word of wanted){if(queryTokens.some(q=>q===word))hits+=1;else if(word.length>=4&&queryTokens.some(q=>q.length>=4&&distance(q,word)<= (Math.max(q.length,word.length)>=7?2:1)))hits+=0.8;else if(word.length>=3&&queryTokens.some(q=>q.length>=3&&sound(q).length>=2&&sound(q)===sound(word)))hits+=0.75;}if(hits===wanted.length)score=Math.max(score,58+Math.min(wanted.length*6,24));else if(hits>=0.75&&hits/wanted.length>=0.65)score=Math.max(score,45+hits*6);}}if(score>0&&pages.some(([path])=>path===entry.path.split('#')[0]))score+=10;if(score>0&&entry.kind==='section'){const heading=tokens(entry.title);if(sectionHints.some(h=>heading.includes(h)))score+=25;if(entry.path.split('#')[0]===currentPage())score+=8;}return {entry,score};}).filter(x=>x.score>=45).sort((a,b)=>b.score-a.score);
    if(!ranked.length)return [];
    const bare=tokens(query).join(' ');
    const exactSections=!explicitPage?ranked.filter(item=>item.entry.kind==='section'&&[item.entry.title,...(item.entry.aliases||[])].some(label=>tokens(label).join(' ')===bare)):[];
    if(exactSections.length){
      const localExact=exactSections.filter(item=>item.entry.path.split('#')[0]===currentPage());
      const canonical=exactSections.filter(item=>pages.some(([path,title,aliases])=>path===item.entry.path.split('#')[0]&&[title,...aliases].some(label=>tokens(label).join(' ')===bare)));
      const exact=localExact.length?localExact:canonical.length?canonical:exactSections;
      return [...new Map(exact.map(item=>[item.entry.path,item.entry])).values()].slice(0,5);
    }
    const local=!explicitPage?ranked.filter(item=>item.entry.kind==='section'&&item.entry.path.split('#')[0]===currentPage()&&item.score>=80):[];const search=local.length?local:ranked;const best=search[0].score;const unique=search.filter((x,i,a)=>a.findIndex(y=>y.entry.path===x.entry.path)===i);if(best>=55&&(!unique[1]||best-unique[1].score>=8))return [unique[0].entry];return unique.filter(x=>best-x.score<8).map(x=>x.entry).slice(0,5);
  }
  async function navigate(chosen){
    if(!active||mode==='navigate')return;showCommandFeedback();commandFeedback.dataset.kind='navigation';clearTimeout(timer);stopSpeech();mode='navigate';options.hidden=true;if(!recognition)listen();const id=generation;
    status.textContent='מעבד את בקשתך… מחפש את העמוד או הנושא';
    if(!entries.length){entries=baseMap();refreshCurrentSections();}
    let targets=chosen?[chosen]:resolve(field.value);
    const needContextMap=!chosen&&(/(?:^|\s)(?:בדף|בעמוד|on the|in the)(?:\s|$)/.test(normalize(field.value))||(/(?:^|\s)(?:ל?השכלה|ל?לימודים|ל?הכשרות|ל?הסמכות|ל?קורסים|education|training|courses|certifications)(?:\s|$)/.test(normalize(field.value))&&!/(?:לשונית|טאב|עמוד|דף|tab|page)/.test(normalize(field.value))));
    if(targets.length!==1||needContextMap){
      await new Promise(done=>{
        let finished=false;const complete=()=>{if(finished)return;finished=true;clearInterval(interval);done();};
        const interval=setInterval(()=>{if(!active||id!==generation||(!needContextMap&&resolve(field.value).length===1))complete();},50);
        siteMap().then(complete,complete);
      });
      if(!active||id!==generation)return;targets=chosen?[chosen]:resolve(field.value);
    }
    if(targets.length!==1){presentTargetChoices(targets);return;}
    const target=targets[0];showCommandFeedback('הבקשה התקבלה. מעביר אל '+target.title+'…');
    webhook('navigate',{transcript:field.value,target:target.path}).catch(()=>{});
    if(!active||id!==generation)return;const url=new URL(target.path,location.origin);if(url.origin!==location.origin)return;
    await paintCommandFeedback();if(!active||id!==generation)return;try{sessionStorage.setItem('portfolioVoiceTransition',JSON.stringify({at:Date.now(),path:url.pathname}));}catch{}saveDraft('');rememberContinuousMicrophone();close({keepMicrophone:true});if(url.pathname===location.pathname&&url.hash){location.hash=url.hash;revealHash();}else if(url.pathname===location.pathname&&!url.hash){window.scrollTo({top:0,behavior:'instant'});}else location.assign(url.href);
  }
  function makeDialog(){
    const style=document.createElement('style');style.id='portfolioVoiceNavigationStyle';style.textContent='#portfolioVoiceNavigation{position:fixed;top:50%;left:50%;margin:0;transform:translate(-50%,-50%);z-index:99997;direction:rtl;width:min(520px,calc(100vw - 32px));max-height:calc(100dvh - 32px);box-sizing:border-box;overflow:auto;padding:24px;border:1px solid #d5e0ed;border-radius:18px;background:#fff;color:#102235;box-shadow:0 16px 60px #10223540;font-family:inherit}#portfolioVoiceNavigation::backdrop{background:#10223590}#portfolioVoiceNavigation h2{margin:0 0 12px;font-size:25px}#portfolioVoiceNavigation p{line-height:1.6;margin:10px 0}#portfolioVoiceNavigation textarea{box-sizing:border-box;width:100%;min-height:85px;padding:12px;border:1px solid #bbcddd;border-radius:10px;font:inherit;resize:vertical;color:#102235;background:#fff}#portfolioVoiceNavigation .voiceActions{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}#portfolioVoiceNavigation button{min-height:42px;padding:10px 14px;border:1px solid #ccd9e7;border-radius:9px;font:inherit;cursor:pointer;background:#edf3ff;color:#195ed8}#portfolioVoiceNavigation button:focus-visible,#portfolioVoiceNavigation textarea:focus-visible{outline:3px solid #195ed8;outline-offset:2px}#portfolioVoiceNavigation button.voicePrimary{background:#195ed8;color:#fff}#portfolioVoiceNavigation [hidden]{display:none!important}#voiceHookStatus{font-size:13px;color:#54677a}#voiceMatches{display:flex;gap:8px;flex-wrap:wrap}';document.head.appendChild(style);
    dialog=document.createElement('dialog');dialog.id='portfolioVoiceNavigation';dialog.setAttribute('aria-labelledby','voiceNavigationTitle');dialog.innerHTML='<h2 id="voiceNavigationTitle">ניווט קולי</h2><div class="voiceIndicator" aria-hidden="true">🎙️</div><input type="hidden" id="voiceNavigationText"><p id="voiceNavigationStatus" hidden></p><p id="voiceHookStatus" hidden></p><div id="voiceMatches" hidden></div><div class="voiceActions"><button type="button" id="voiceMic">חדש האזנה</button><button type="button" id="voiceRestart">התחל מחדש</button><button type="button" id="voiceClose">סיים ניווט קולי</button></div><div class="voiceActions"><button type="button" id="voiceCheckMic">בדוק מיקרופון</button><button type="button" id="voiceCheckLevel">בדוק עוצמת מיקרופון</button></div><section id="voiceDiagnostics" hidden><p id="voiceDiagnosticMessage" role="status" aria-live="polite"></p><div id="voiceMicMeter" hidden><label for="voiceMicLevel">עוצמת הקול הנקלטת</label><meter id="voiceMicLevel" min="0" max="1" value="0" aria-label="עוצמת המיקרופון"></meter></div><div id="voiceManualHelp" hidden><p id="voiceManualInstructions"></p><div class="voiceActions"><a href="ms-settings:sound">הגדרות קול ב־Windows</a><a href="ms-settings:privacy-microphone">גישה למיקרופון ב־Windows</a><a href="https://support.microsoft.com/en-us/windows/hardware/drivers/fix-microphone-problems" target="_blank" rel="noopener noreferrer">עזרה בפתרון בעיות מיקרופון</a></div></div></section><div id="voiceOptions" aria-hidden="true" hidden></div>';
    const visual=document.createElement('style');visual.textContent='#portfolioVoiceNavigation .voiceIndicator{text-align:center;font-size:54px;margin:20px 0}#portfolioVoiceNavigation .voiceActions{justify-content:center}#portfolioVoiceNavigation #voiceOptions{display:none!important}';document.head.appendChild(visual);
    dialog.querySelector('#voiceCheckMic').onclick=()=>runMicrophoneCheck(false);dialog.querySelector('#voiceCheckLevel').onclick=()=>runMicrophoneCheck(true); visual.textContent+='#portfolioVoiceNavigation{right:auto;bottom:auto;z-index:100001;max-width:calc(100vw - 32px)}#voiceDiagnostics{padding:12px;margin-top:14px;border:1px solid #d5e0ed;border-radius:10px;background:#f6f9ff;font-size:14px}#voiceMicLevel{display:block;width:100%;height:24px;margin-top:6px}#voiceManualHelp a{color:#195ed8;text-decoration:underline}#portfolioVoiceNavigation button:disabled{opacity:.55;cursor:wait}'; document.body.appendChild(dialog);field=dialog.querySelector('input[type=hidden]');status=dialog.querySelector('#voiceNavigationStatus');hookStatus=dialog.querySelector('#voiceHookStatus');options=dialog.querySelector('#voiceOptions');matches=dialog.querySelector('#voiceMatches');mic=dialog.querySelector('#voiceMic');
    dialog.querySelector('#voiceRestart').onclick=()=>begin();dialog.querySelector('#voiceClose').onclick=finishVoiceSession;
    mic.onclick=()=>{blocked=false;captureState.error='';stopSpeech();stopListening();requestMicrophone();listen();clearTimeout(timer);timer=setTimeout(showChoices,30000);};
    dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
    document.addEventListener('keydown',e=>{if(active&&e.key==='Escape'){e.preventDefault();close();}});
  }
  function open(request=''){
    if(active)return;Object.assign(captureState,{recognition:'idle',error:'',audioStarted:false,speechDetected:false,resultReceived:false,microphoneSignal:false});rememberContinuousMicrophone();readRequestId++;readStartPending=false;stopWakeListening();if(!dialog)makeDialog();lastFocus=document.activeElement;active=true;session=window.crypto?.randomUUID?.()||String(Date.now());dialog.show();syncToggle();
    primeSharedAudio();requestMicrophone();
    document.querySelectorAll('#pageReadButton,#englishPageReadButton').forEach(b=>{if(b.dataset.reading==='1')b.click();});
    if(typeof request==='string'&&request){generation++;mode='listen';saveDraft(request);navigate();}else begin(false);hookStatus.textContent='מחבר ל־Make…';const id=generation;
    siteMap().then(async mapping=>{let notified=false;try{notified=localStorage.getItem('portfolioVoiceMakeMapDate')===mapVersion+':'+mapping.date;}catch{}const remap=mapping.remap||!notified;const response=await webhook('open',{remap,site_map:remap?mapping.entries:[],date:mapping.date});try{localStorage.setItem('portfolioVoiceMakeMapDate',mapVersion+':'+mapping.date);}catch{}return response;}).then(()=>{if(active&&id===generation)hookStatus.textContent='Make קיבל את הלחיצה. הניווט מוכן.';}).catch(()=>{if(active&&id===generation)hookStatus.textContent='Make לא אישר את הלחיצה. אפשר עדיין לנווט באתר.';});
  }
  try{const transition=JSON.parse(sessionStorage.getItem('portfolioVoiceTransition')||'null');sessionStorage.removeItem('portfolioVoiceTransition');if(transition&&Date.now()-transition.at<10000&&continuousMicrophone&&!voiceSessionEnded){showCommandFeedback('העמוד נפתח. מחדש האזנה…');commandFeedback.dataset.kind='navigation';}}catch{}
  setInterval(()=>{
    if(voiceSessionEnded||!continuousMicrophone||microphonePending||microphonePermission==='denied')return;
    if(!hasLiveMicrophone()){if(microphonePermission==='granted')resumeContinuousMicrophone();return;}
    if(active){if(!recognition&&!blocked)listen();}else if(!wakeRecognition&&wakePermission)startWakeListening();
  },1500);
  navigator.mediaDevices?.addEventListener?.('devicechange',()=>{if(continuousMicrophone&&!voiceSessionEnded&&!hasLiveMicrophone()&&microphonePermission!=='denied'){blocked=false;resumeContinuousMicrophone();}});
  window.PortfolioVoiceNavigation={open,close:finishVoiceSession,finish:finishVoiceSession,isActive:()=>active||continuousMicrophone,getDiagnostics:()=>({...captureState,microphoneOpen:hasLiveMicrophone(),permission:microphonePermission,microphoneError:microphoneFailure,continuousRequested:continuousMicrophone,sessionEnded:voiceSessionEnded,recognitionRunning:Boolean(recognition||wakeRecognition),echoCancellation:microphoneStream?.getAudioTracks()[0]?.getSettings?.().echoCancellation??null,speechRecognitionSupported:Boolean(window.SpeechRecognition||window.webkitSpeechRecognition),sessionActive:active||continuousMicrophone})};
})();