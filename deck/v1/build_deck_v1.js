
const pptxgen = require("/usr/local/lib/node_modules/pptxgenjs");
const fs = require("fs");
const L = "/workspace/18_grokballs_hackaton/logo/";
const INK="101114", CLOUD="F7F6F2", LIME="C8F542", CORAL="FF6B4A", SKY="5CC8FF", LILAC="A99BFF", CARD="1B1D22";
const H="Fredoka", B="DM Sans";
function dims(f){const b=fs.readFileSync(L+f);return [b.readUInt32BE(16),b.readUInt32BE(20)];}
function img(s,f,x,y,w,h){ // fit inside w x h keep aspect, centered
  const [iw,ih]=dims(f); const r=Math.min(w/iw,h/ih); const ww=iw*r, hh=ih*r;
  s.addImage({path:L+f,x:x+(w-ww)/2,y:y+(h-hh)/2,w:ww,h:hh});
}
const p = new pptxgen(); p.layout="LAYOUT_WIDE"; p.title="GrokBalls pitch template"; p.author="GrokBalls team";
const notes = [];
function base(dark, n){ const s=p.addSlide(); s.background={color:dark?INK:CLOUD};
  s.addText("GrokBalls  ·  "+n+" / 9",{x:0.6,y:7.05,w:6,h:0.3,fontFace:B,fontSize:12,color:dark?"9A9CA3":"6B6D74",margin:0});
  return s;}
function title(s,t,dark,y=0.55){ s.addText(t,{x:0.6,y:y,w:12.1,h:0.95,fontFace:H,fontSize:42,bold:true,color:dark?CLOUD:INK,margin:0,valign:"top",fit:"shrink"}); }
function ph(s,txt,x,y,w,h,dark,fs=18){ s.addShape(p.ShapeType.roundRect,{x,y,w,h,rectRadius:0.2,fill:{color:dark?CARD:"FFFFFF"},line:{color:dark?LIME:INK,width:2,dashType:"dash"}});
  s.addText(txt,{x:x+0.2,y:y+0.1,w:w-0.4,h:h-0.2,fontFace:B,fontSize:fs,color:dark?LIME:INK,align:"center",valign:"middle",bold:true,margin:0}); }
function card(s,x,y,w,h,fill,line){ s.addShape(p.ShapeType.roundRect,{x,y,w,h,rectRadius:0.22,fill:{color:fill},line:line?{color:line,width:2}:{type:"none"}}); }

// 1 Title
{ const s=base(true,1);
  img(s,"grokballs-logo-horizontal-transparent-fordark.png",0.6,0.5,4.2,1.1);
  s.addText([{text:"Your desk buddy",options:{color:CLOUD,breakLine:true}},{text:"that has your back.",options:{color:LIME}}],{x:0.6,y:2.1,w:7.4,h:2.3,fontFace:H,fontSize:58,bold:true,margin:0,valign:"top"});
  s.addText("[PLACEHOLDER: team name · hackathon name · date]",{x:0.6,y:4.9,w:7,h:0.5,fontFace:B,fontSize:20,color:CLOUD,margin:0});
  s.addText("A Grok-powered companion that sits on your desk and looks after you while you work.",{x:0.6,y:5.5,w:6.8,h:0.9,fontFace:B,fontSize:20,color:"B9BBC2",margin:0,valign:"top"});
  img(s,"mascot-happy-transparent.png",8.0,0.9,4.9,5.3);
  notes.push(["0:00 to 0:10","Hi, we're team [TEAM NAME]. Most teams here built software. We built a friend you can actually hold. Meet GrokBalls: your desk buddy that has your back."]); }
// 2 Problem
{ const s=base(false,2); title(s,"We sit still while the clock keeps moving.",false);
  s.addText("We work online all day, so our bodies and our breaks fall behind. Phone alarms don't fix it, because they live on the same screen we're already stuck on.",{x:0.6,y:1.9,w:5.3,h:2.6,fontFace:B,fontSize:22,color:INK,margin:0,valign:"top"});
  img(s,"mascot-sleepy-transparent.png",0.8,4.4,2.5,2.5);
  const items=[["Same posture for hours","Back and neck pay the bill.",CORAL],["Eyes on a phone and a screen","Hours vanish and nobody notices.",SKY],["Water and breaks forgotten","Easy to skip, hard to catch up.",LILAC]];
  items.forEach((it,i)=>{ const y=1.9+i*1.65; card(s,6.5,y,6.2,1.45,"FFFFFF",INK); s.addShape(p.ShapeType.ellipse,{x:6.8,y:y+0.4,w:0.65,h:0.65,fill:{color:it[2]},line:{type:"none"}});
    s.addText(it[0],{x:7.75,y:y+0.2,w:4.8,h:0.55,fontFace:H,fontSize:24,bold:true,color:INK,margin:0});
    s.addText(it[1],{x:7.75,y:y+0.78,w:4.8,h:0.5,fontFace:B,fontSize:18,color:"3A3C42",margin:0}); });
  notes.push(["0:10 to 0:28","We work online all day. We sit in the same posture, stay on our phones, and forget the time. Our backs, our necks and our water bottles all pay for it. And phone alarms don't help, because they live on the screen we're already stuck on."]); }
// 3 Solution
{ const s=base(true,3); title(s,"Meet GrokBalls.",true);
  img(s,"mascot-nudge-transparent.png",0.6,1.6,4.8,4.9);
  const it=[["Notice","Sensors read your posture and how long you've been still.",LIME],["Nudge","A short, kind line from Grok, with a face and light to match.",CORAL],["Cheer","It celebrates the breaks you take, so good habits feel good.",SKY]];
  it.forEach((t,i)=>{ const y=1.7+i*1.5; card(s,5.9,y,6.8,1.3,CARD); s.addShape(p.ShapeType.roundRect,{x:6.1,y:y+0.2,w:0.12,h:0.9,rectRadius:0.05,fill:{color:t[2]},line:{type:"none"}});
    s.addText(t[0],{x:6.45,y:y+0.12,w:6,h:0.5,fontFace:H,fontSize:26,bold:true,color:t[2],margin:0});
    s.addText(t[1],{x:6.45,y:y+0.65,w:6.0,h:0.55,fontFace:B,fontSize:18,color:CLOUD,margin:0}); });
  s.addShape(p.ShapeType.roundRect,{x:5.9,y:6.2,w:6.8,h:0.65,rectRadius:0.3,fill:{color:CORAL},line:{type:"none"}});
  s.addText("\u201CHey, shoulders back with me?\u201D",{x:6.1,y:6.2,w:6.4,h:0.65,fontFace:H,fontSize:22,bold:true,color:INK,margin:0,valign:"middle"});
  notes.push(["0:28 to 0:42","GrokBalls is a small, friendly ball that sits next to your screen. It notices how you're sitting, talks with you through Grok, and nudges you at the right moment. Not an alarm. A friend."]); }
// 4 How it works
{ const s=base(false,4); title(s,"How it works: sense, think, nudge.",false);
  const cols=[["1  Sense","Posture, presence and time still.","[PLACEHOLDER: sensors, e.g. camera, depth or IMU]",LIME],["2  Think","Grok understands the moment and picks one kind line.","[PLACEHOLDER: Grok API, prompts, rules]",SKY],["3  Nudge","Voice, a face and an LED ring show the mood.","[PLACEHOLDER: speaker, screen, LED ring]",CORAL]];
  cols.forEach((c,i)=>{ const x=0.6+i*4.2; card(s,x,1.9,3.7,4.3,"FFFFFF",INK); s.addShape(p.ShapeType.roundRect,{x:x+0.3,y:2.15,w:1.9,h:0.5,rectRadius:0.25,fill:{color:c[3]},line:{type:"none"}});
    s.addText(c[0],{x:x+0.3,y:2.15,w:1.9,h:0.5,fontFace:H,fontSize:20,bold:true,color:INK,align:"center",valign:"middle",margin:0});
    s.addText(c[1],{x:x+0.3,y:2.95,w:3.1,h:1.5,fontFace:B,fontSize:22,color:INK,margin:0,valign:"top"});
    s.addShape(p.ShapeType.roundRect,{x:x+0.3,y:4.7,w:3.1,h:1.2,rectRadius:0.15,fill:{color:CLOUD},line:{color:INK,width:1.5,dashType:"dash"}});
    s.addText(c[2],{x:x+0.4,y:4.75,w:2.9,h:1.1,fontFace:B,fontSize:16,color:INK,align:"center",valign:"middle",margin:0});
    if(i<2) s.addShape(p.ShapeType.rightArrow,{x:x+3.75,y:3.7,w:0.4,h:0.5,fill:{color:INK},line:{type:"none"}}); });
  s.addText("Privacy first: a clear \u201Ceyes closed\u201D face shows when sensing is off.",{x:0.6,y:6.45,w:12,h:0.4,fontFace:B,fontSize:18,color:"3A3C42",margin:0});
  notes.push(["0:42 to 1:00","Three parts. Sensors watch your posture and how long you've been still. Grok understands what's going on and decides what to say. Then the ball speaks, changes its face and glows, so the nudge feels kind, not bossy."]); }
// 5 Demo
{ const s=base(true,5); title(s,"Live demo: watch it nudge.",true);
  ph(s,"[PLACEHOLDER: demo video or live photo of GrokBalls on a desk, 16:9]",0.6,1.7,7.6,4.5,true,22);
  const st=[["1","Slouch","The ball notices and asks for shoulders back.",CORAL],["2","Talk","Ask it the time. It answers and mentions water.",SKY],["3","Break","Stand up. It celebrates.",LIME]];
  st.forEach((t,i)=>{ const y=1.7+i*1.55; card(s,8.6,y,4.1,1.35,CARD); s.addShape(p.ShapeType.ellipse,{x:8.8,y:y+0.35,w:0.65,h:0.65,fill:{color:t[3]},line:{type:"none"}});
    s.addText(t[0],{x:8.8,y:y+0.35,w:0.65,h:0.65,fontFace:H,fontSize:22,bold:true,color:INK,align:"center",valign:"middle",margin:0});
    s.addText(t[1],{x:9.65,y:y+0.15,w:2.9,h:0.45,fontFace:H,fontSize:22,bold:true,color:t[3],margin:0});
    s.addText(t[2],{x:9.65,y:y+0.6,w:2.9,h:0.7,fontFace:B,fontSize:16,color:CLOUD,margin:0,valign:"top"}); });
  s.addText("Backup plan: [PLACEHOLDER: pre-recorded clip if the live demo fails]",{x:0.6,y:6.4,w:12,h:0.4,fontFace:B,fontSize:16,color:"B9BBC2",margin:0});
  notes.push(["1:00 to 1:25","Let's show you. [START DEMO] I slouch. Watch the ball. It notices, and says: shoulders back with me? I sit up, and it cheers. Now I ask it what time it is, and it answers and reminds me to drink water."]); }
// 6 Why hardware
{ const s=base(false,6); title(s,"Why hardware?",false);
  s.addText("Software gets ignored. A friend on your desk doesn't.",{x:0.6,y:1.45,w:9,h:0.5,fontFace:B,fontSize:22,color:INK,margin:0});
  const rows=[["Phone or app alert","GrokBalls"],["Lives on the screen you're stuck on","Sits in your line of sight"],["Easy to swipe away","Has a face, easy to like"],["One-way ping","Talks with you, you can answer"]];
  rows.forEach((r,i)=>{ const y=2.3+i*1.0; const hdr=i===0;
    card(s,0.6,y,4.9,0.85,hdr?INK:"FFFFFF",hdr?null:INK); card(s,5.8,y,4.9,0.85,hdr?LIME:"FFFFFF",hdr?null:INK);
    s.addText(r[0],{x:0.85,y:y,w:4.5,h:0.85,fontFace:hdr?H:B,fontSize:hdr?22:20,bold:hdr,color:hdr?CLOUD:INK,valign:"middle",margin:0});
    s.addText(r[1],{x:6.05,y:y,w:4.5,h:0.85,fontFace:hdr?H:B,fontSize:hdr?22:20,bold:hdr,color:INK,valign:"middle",margin:0}); });
  img(s,"mascot-happy-transparent.png",10.9,2.3,2.1,2.1);
  s.addText("[PLACEHOLDER: one proof point, e.g. user quote or test result]",{x:0.6,y:6.4,w:11,h:0.4,fontFace:B,fontSize:16,color:"3A3C42",margin:0});
  notes.push(["1:25 to 1:37","Why hardware? Software gets ignored. A little ball that sits in your line of sight, with a face, is hard to ignore and easy to like. We listen to friends more than to notifications."]); }
// 7 Tech stack
{ const s=base(true,7); title(s,"Under the hood.",true);
  const t=[["Brain","Grok API","[PLACEHOLDER: model, prompts, voice]",LIME],["Senses","Sensors","[PLACEHOLDER: camera, depth, IMU, mic]",SKY],["Body","Electronics","[PLACEHOLDER: board, speaker, screen, LED ring, shell]",CORAL],["Software","App and logic","[PLACEHOLDER: stack, repos merged today]",LILAC]];
  t.forEach((c,i)=>{ const x=0.6+i*3.1; card(s,x,1.8,2.9,4.4,CARD); s.addShape(p.ShapeType.roundRect,{x:x+0.25,y:2.05,w:1.5,h:0.45,rectRadius:0.22,fill:{color:c[3]},line:{type:"none"}});
    s.addText(c[0],{x:x+0.25,y:2.05,w:1.5,h:0.45,fontFace:H,fontSize:18,bold:true,color:INK,align:"center",valign:"middle",margin:0});
    s.addText(c[1],{x:x+0.25,y:2.8,w:2.4,h:0.8,fontFace:H,fontSize:26,bold:true,color:CLOUD,margin:0,valign:"top"});
    s.addShape(p.ShapeType.roundRect,{x:x+0.25,y:3.9,w:2.4,h:1.9,rectRadius:0.15,fill:{color:INK},line:{color:c[3],width:1.5,dashType:"dash"}});
    s.addText(c[2],{x:x+0.35,y:3.95,w:2.2,h:1.8,fontFace:B,fontSize:16,color:c[3],align:"center",valign:"middle",margin:0}); });
  notes.push(["1:37 to 1:45","Under the hood: Grok is the brain, sensors give it context, and [BOARD] is the body. [FILL IN ONE LINE ABOUT THE STACK.]"]); }
// 8 Team
{ const s=base(false,8); title(s,"Three builders, one ball.",false);
  for(let i=0;i<3;i++){ const x=0.6+i*4.2; card(s,x,1.9,3.7,4.5,"FFFFFF",INK);
    s.addShape(p.ShapeType.ellipse,{x:x+0.85,y:2.15,w:2.0,h:2.0,fill:{color:CLOUD},line:{color:INK,width:2,dashType:"dash"}});
    s.addText("[PHOTO]",{x:x+0.85,y:2.15,w:2.0,h:2.0,fontFace:B,fontSize:18,bold:true,color:INK,align:"center",valign:"middle",margin:0});
    s.addText("[NAME "+(i+1)+"]",{x:x+0.2,y:4.4,w:3.3,h:0.5,fontFace:H,fontSize:26,bold:true,color:INK,align:"center",margin:0});
    s.addText("[ROLE: software, hardware or design]",{x:x+0.2,y:5.0,w:3.3,h:0.9,fontFace:B,fontSize:18,color:"3A3C42",align:"center",valign:"top",margin:0}); }
  notes.push(["1:45 to 1:52","We're three builders: [NAME] on software, [NAME] on hardware, and [NAME] on design and story."]); }
// 9 Ask
{ const s=base(true,9);
  s.addText([{text:"Next: put GrokBalls",options:{color:CLOUD,breakLine:true}},{text:"on real desks.",options:{color:LIME}}],{x:0.6,y:0.9,w:7.5,h:1.9,fontFace:H,fontSize:48,bold:true,margin:0,valign:"top"});
  ph(s,"[PLACEHOLDER: the ask. e.g. pilot testers, mentors, partners, feedback]",0.6,3.1,7.2,1.5,true,20);
  s.addText("Thank you!",{x:0.6,y:4.95,w:7,h:0.8,fontFace:H,fontSize:40,bold:true,color:CLOUD,margin:0});
  s.addText("[PLACEHOLDER: contact, QR code or repo link]",{x:0.6,y:5.85,w:7,h:0.5,fontFace:B,fontSize:18,color:"B9BBC2",margin:0});
  img(s,"mascot-celebrate-transparent.png",8.3,1.0,4.5,4.6);
  img(s,"grokballs-logo-horizontal-transparent-fordark.png",8.9,5.8,3.6,0.95);
  notes.push(["1:52 to 2:00","Next, we want to put GrokBalls on real desks and learn what people love. Thank you. GrokBalls: your desk buddy that has your back."]); }

// notes + word count
let words=0;
notes.forEach((n,i)=>{ words+=n[1].split(/\s+/).length; });
const sl=p.slides || p._slides;
notes.forEach((n,i)=>{ sl[i].addNotes("["+n[0]+"]  "+n[1]+"\n\nTip: replace every [PLACEHOLDER] before you present. Keep eye contact on the ball, not the slide."); });
console.log("script words",words);
p.writeFile({fileName:"/workspace/18_grokballs_hackaton/slides/GrokBalls_Pitch_Template_v1.pptx"}).then(()=>console.log("done"));
