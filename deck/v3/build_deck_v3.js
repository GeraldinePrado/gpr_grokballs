
const pptxgen = require("pptxgenjs");
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
pres.title = "GrokBalls Pitch v3"; pres.author = "Team GrokBalls";
const INK="101114", CLOUD="F7F6F2", LIME="C8F542", CORAL="FF6B4A", SKY="5CC8FF", LILAC="A99BFF";
const H="Lilita One", B="DM Sans";
const IMG="/workspace/18_grokballs_hackaton/hero_v3/";
const TOTAL=10;
const S = JSON.parse(require("fs").readFileSync("/workspace/18_grokballs_hackaton/slides/v3_script.json","utf8"));

function card(s,x,y,w,h,fill,opt={}){
  const off=opt.off??0.1, r=opt.r??0.12;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:x+off,y:y+off,w,h,fill:{color:INK},line:{color:INK,width:0},rectRadius:r});
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y,w,h,fill:{color:fill},line:{color:INK,width:opt.lw??3,dashType:opt.dash||"solid"},rectRadius:r});
}
function pic(s,file,x,y,w,h,off=0.12){
  s.addShape(pres.shapes.RECTANGLE,{x:x+off,y:y+off,w,h,fill:{color:INK},line:{color:INK,width:0}});
  s.addShape(pres.shapes.RECTANGLE,{x:x-0.05,y:y-0.05,w:w+0.1,h:h+0.1,fill:{color:INK},line:{color:INK,width:0}});
  s.addImage({path:IMG+file,x,y,w,h});
}
function title(s,t,x=0.6,y=0.45,w=12.1,fs=44,color=INK){
  s.addText(t,{x,y,w,h:1.0,fontFace:H,fontSize:fs,color,margin:0,valign:"top"});
}
function pill(s,t,x,y,w,fill,rot=0,color=INK,fs=14){
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:x+0.06,y:y+0.06,w,h:0.46,fill:{color:INK},line:{color:INK,width:0},rectRadius:0.23,rotate:rot});
  s.addText(t,{x,y,w,h:0.46,shape:pres.shapes.ROUNDED_RECTANGLE,rectRadius:0.23,fill:{color:fill},line:{color:INK,width:2.5},fontFace:B,bold:true,fontSize:fs,color,align:"center",valign:"middle",margin:0,rotate:rot});
}
function foot(s,n,dark=false){
  s.addText("GrokBalls v3  |  Powered by Grok Bot",{x:0.6,y:7.0,w:7,h:0.3,fontFace:B,fontSize:11,bold:true,color:INK,margin:0});
  s.addText(n+" / "+TOTAL,{x:11.7,y:7.0,w:1.0,h:0.3,fontFace:B,fontSize:11,bold:true,color:INK,align:"right",margin:0});
}
function base(bg,n,notes){ const s=pres.addSlide(); s.background={color:bg}; foot(s,n); s.addNotes(notes); return s; }
function body(s,t,x,y,w,h,fs=16,color=INK,bold=false){ s.addText(t,{x,y,w,h,fontFace:B,fontSize:fs,color,margin:0,valign:"top",bold}); }

// 1 cover
{ const s=base(LIME,1,S[0]);
  pill(s,"Grok Bot Hackathon  |  Chiang Mai  |  12 Dec 2026",0.6,0.5,6.4,CLOUD);
  s.addText("GrokBalls",{x:0.6,y:1.25,w:7,h:1.6,fontFace:H,fontSize:88,color:INK,margin:0,valign:"top"});
  s.addText("Grok Bot, in the physical world.",{x:0.6,y:2.95,w:6.8,h:1.1,fontFace:H,fontSize:34,color:INK,margin:0,valign:"top"});
  card(s,0.6,4.35,6.2,0.95,CLOUD,{off:0.1});
  s.addText("Your desk buddy that has your back.",{x:0.6,y:4.35,w:6.2,h:0.95,fontFace:B,bold:true,fontSize:22,color:INK,align:"center",valign:"middle",margin:0});
  pill(s,"Powered by Grok Bot",0.6,5.75,3.0,CORAL,-2,INK,16);
  body(s,"[TEAM NAME]  |  [TEAM TO FILL: names and roles]",0.6,6.5,7,0.35,13,INK,true);
  pic(s,"GrokBalls_hero_v3_A_mascot-hero.jpg",7.75,0.6,5.0,5.0);
}
// 2 problem
{ const s=base(CLOUD,2,S[1]);
  title(s,"Grok Bot lives online. We sit too long.",0.6,0.45,12,42);
  card(s,0.6,1.75,5.2,2.2,SKY); 
  s.addText("Grok Bot",{x:0.85,y:1.9,w:4.7,h:0.45,fontFace:H,fontSize:24,color:INK,margin:0});
  body(s,"An AI teammate with its own computer. It works in the cloud around the clock and finishes jobs end to end.",0.85,2.45,4.7,1.4,16);
  card(s,0.6,4.35,5.2,2.3,LILAC);
  s.addText("The people it helps",{x:0.85,y:4.5,w:4.7,h:0.45,fontFace:H,fontSize:24,color:INK,margin:0});
  body(s,"Same posture for hours. Eyes on a screen. Water and breaks forgotten. A phone alarm lives on the very screen we are stuck on.",0.85,5.05,4.7,1.5,16);
  pic(s,"GrokBalls_hero_v3_B_desk-nudge.jpg",6.5,1.75,6.2,4.65);
  pill(s,"So we gave Grok Bot a body.",7.6,6.35,4.4,LIME,0,INK,16);
}
// 3 meet
{ const s=base(LIME,3,S[2]);
  title(s,"Meet GrokBalls: a Grok Bot with a body.",0.6,0.45,12,42);
  pic(s,"GrokBalls_hero_v3_C_expression-sheet.jpg",0.7,1.65,4.9,4.9);
  const items=[["Notice","Sensors read how you sit and how long you have been still.",CLOUD],["Nudge","A short, kind line from the Bot, with a face and a light to match.",CORAL],["Cheer","It celebrates the breaks you take, so good habits feel good.",SKY]];
  items.forEach((it,i)=>{ const y=1.65+i*1.55; card(s,6.3,y,6.4,1.35,it[2]);
    s.addText(it[0],{x:6.55,y:y+0.12,w:2.2,h:0.5,fontFace:H,fontSize:26,color:INK,margin:0});
    body(s,it[1],6.55,y+0.65,5.9,0.7,16); });
  pill(s,"Not an alarm. A friend.",6.3,6.4,3.2,CLOUD,0,INK,16);
}
// 4 how it works
{ const s=base(CLOUD,4,S[3]);
  title(s,"How it works: sense, signal, think, reply.",0.6,0.45,12,42);
  const st=[["1  Sense","Device sensors","Posture and time sitting are checked on the device.",LIME],["2  Signal","Webhook","A tiny event: sat_45, slouch_2 or break_back.",SKY],["3  Think","GrokBalls Bot","A real Grok Bot picks one kind, short line.",LILAC],["4  Reply","Voice and light","The ball speaks, changes its face and glows.",CORAL]];
  st.forEach((a,i)=>{ const x=0.6+i*3.1; card(s,x,1.9,2.75,3.3,a[3]);
    s.addText(a[0],{x:x+0.22,y:2.05,w:2.3,h:0.55,fontFace:H,fontSize:28,color:INK,margin:0});
    s.addText(a[1],{x:x+0.22,y:2.75,w:2.3,h:0.45,fontFace:B,bold:true,fontSize:17,color:INK,margin:0});
    body(s,a[2],x+0.22,3.3,2.3,1.8,17);
    if(i<3) s.addText(">",{x:x+2.72,y:3.35,w:0.45,h:0.6,fontFace:H,fontSize:34,color:INK,align:"center",margin:0}); });
  card(s,0.6,5.65,12.1,0.8,CLOUD,{off:0.08});
  s.addText("The device spots events locally, so the Bot only wakes when something happens.",{x:0.6,y:5.65,w:12.1,h:0.8,fontFace:B,bold:true,fontSize:17,color:INK,align:"center",valign:"middle",margin:0});
}
// 5 hardware placeholder
{ const s=base(CLOUD,5,S[4]);
  title(s,"What the hardware senses",0.6,0.45,9,44);
  pill(s,"PLACEHOLDER: TEAM TO FILL",9.4,0.55,3.3,CORAL,2,INK,14);
  body(s,"Hardware teammate: [TEAM TO FILL: name]",0.6,1.4,8,0.4,16,INK,true);
  const bx=[["Sensor 1","[TEAM TO FILL] e.g. what it measures (posture, presence, tilt)"],["Sensor 2","[TEAM TO FILL] e.g. sitting time or motion"],["Board and power","[TEAM TO FILL] board, Wi-Fi, battery or USB"]];
  bx.forEach((b,i)=>{ const x=0.6+i*4.1; card(s,x,2.1,3.8,3.2,CLOUD,{dash:"dash"});
    s.addText(b[0],{x:x+0.25,y:2.3,w:3.3,h:0.5,fontFace:H,fontSize:26,color:INK,margin:0});
    body(s,b[1],x+0.25,2.95,3.3,2.2,18); });
  card(s,0.6,5.7,12.1,0.9,LIME,{off:0.08});
  s.addText("Events it sends: sat_45  |  slouch_2  |  break_back      Photo of the device: [TEAM TO FILL]",{x:0.85,y:5.7,w:11.6,h:0.9,fontFace:B,bold:true,fontSize:16,color:INK,valign:"middle",margin:0});
}
// 6 software flow placeholder
{ const s=base(LILAC,6,S[5]);
  title(s,"The software flow",0.6,0.45,9,44);
  pill(s,"PLACEHOLDER: TEAM TO FILL",9.4,0.55,3.3,CORAL,2,INK,14);
  body(s,"Software teammate: [TEAM TO FILL: name]",0.6,1.4,8,0.4,16,INK,true);
  const bx=[["Device event","[TEAM TO FILL] what the device sends"],["Webhook","[TEAM TO FILL] endpoint and payload"],["GrokBalls Bot","[TEAM TO FILL] prompt and rules"],["Reply","[TEAM TO FILL] voice, screen, light"]];
  bx.forEach((b,i)=>{ const x=0.6+i*3.1; card(s,x,2.2,2.75,3.0,CLOUD,{dash:"dash"});
    s.addText(b[0],{x:x+0.2,y:2.4,w:2.4,h:0.5,fontFace:H,fontSize:24,color:INK,margin:0});
    body(s,b[1],x+0.2,3.05,2.35,2.0,15);
    if(i<3) s.addText(">",{x:x+2.72,y:3.4,w:0.45,h:0.6,fontFace:H,fontSize:34,color:INK,align:"center",margin:0}); });
  card(s,0.6,5.6,12.1,0.95,CLOUD,{off:0.08});
  s.addText("Diagram or screenshot of the app and repo: [TEAM TO FILL]",{x:0.85,y:5.6,w:11.6,h:0.95,fontFace:B,bold:true,fontSize:16,color:INK,valign:"middle",margin:0});
}
// 7 demo
{ const s=base(LIME,7,S[6]);
  title(s,"Live demo: watch it nudge.",0.6,0.45,9,44);
  pill(s,"PLACEHOLDER: TEAM TO FILL",9.4,0.55,3.3,CORAL,2,INK,14);
  card(s,0.6,1.6,7.2,4.05,CLOUD,{dash:"dash"});
  s.addText("[TEAM TO FILL]\nLive demo area or photo of GrokBalls on a desk",{x:0.6,y:1.6,w:7.2,h:4.05,fontFace:B,bold:true,fontSize:20,color:INK,align:"center",valign:"middle",margin:0});
  const st=[["Slouch","Device sends slouch_2. The ball asks for shoulders back.",SKY],["Talk","Ask it the time. It answers and mentions water.",LILAC],["Break","Stand up. Device sends break_back. It celebrates.",CORAL]];
  st.forEach((a,i)=>{ const y=1.6+i*1.4; card(s,8.2,y,4.5,1.2,a[2],{off:0.08});
    s.addText((i+1)+"  "+a[0],{x:8.4,y:y+0.08,w:4.1,h:0.4,fontFace:H,fontSize:22,color:INK,margin:0});
    body(s,a[1],8.4,y+0.5,4.1,0.65,14); });
  card(s,0.6,5.95,12.1,0.8,CORAL,{off:0.08});
  s.addText("BACKUP: pre-recorded video clip [TEAM TO FILL: file name and where it is saved]. Play it if the live demo fails.",{x:0.85,y:5.95,w:11.6,h:0.8,fontFace:B,bold:true,fontSize:15,color:INK,valign:"middle",margin:0});
}
// 8 why a body
{ const s=base(CLOUD,8,S[7]);
  title(s,"Why give a Bot a body? Software gets ignored.",0.6,0.45,12.1,40);
  card(s,0.6,1.7,4.1,4.3,CLOUD);
  s.addText("Phone or app alert",{x:0.85,y:1.85,w:3.6,h:0.5,fontFace:H,fontSize:24,color:INK,margin:0});
  ["Lives on the screen you are stuck on","Easy to swipe away","One-way ping"].forEach((t,i)=>{ s.addText("x",{x:0.85,y:2.65+i*1.05,w:0.3,h:0.4,fontFace:H,fontSize:22,color:CORAL,margin:0}); body(s,t,1.2,2.68+i*1.05,3.3,0.95,18); });
  pic(s,"GrokBalls_hero_v3_D_product-render.jpg",5.2,1.7,3.4,3.4);
  pill(s,"vs",6.4,5.3,1.0,LIME,0,INK,16);
  card(s,9.1,1.7,3.6,4.3,LIME);
  s.addText("GrokBalls",{x:9.35,y:1.85,w:3.2,h:0.5,fontFace:H,fontSize:24,color:INK,margin:0});
  ["Sits in your line of sight","Has a face, easy to like","A real Grok Bot you can talk back to"].forEach((t,i)=>{ s.addText("+",{x:9.35,y:2.65+i*1.05,w:0.3,h:0.4,fontFace:H,fontSize:24,color:INK,margin:0}); body(s,t,9.75,2.68+i*1.05,2.8,0.95,18); });
  s.addText("Proof point: [TEAM TO FILL: user quote or test result]",{x:0.6,y:6.35,w:12.1,h:0.4,fontFace:B,bold:true,fontSize:14,color:INK,align:"center",margin:0});
}
// 9 next
{ const s=base(SKY,9,S[8]);
  title(s,"Where it goes next.",0.6,0.45,9,44);
  const st=[["More senses","Water, light, noise, standing time.",CLOUD],["More moods","New faces, voices and little celebrations.",LIME],["Every desk","Home offices, teams and classrooms, one buddy each.",LILAC]];
  st.forEach((a,i)=>{ const x=0.6+i*4.1; card(s,x,1.8,3.8,3.2,a[2]);
    s.addText(a[0],{x:x+0.25,y:2.0,w:3.3,h:0.6,fontFace:H,fontSize:28,color:INK,margin:0});
    body(s,a[1],x+0.25,2.8,3.3,2.0,18); });
  card(s,0.6,5.45,12.1,1.0,CLOUD,{off:0.08});
  s.addText("Healthy habits, delivered by a friend that has a real Grok Bot behind its face.",{x:0.6,y:5.45,w:12.1,h:1.0,fontFace:B,bold:true,fontSize:19,color:INK,align:"center",valign:"middle",margin:0});
}
// 10 closing
{ const s=base(LIME,10,S[9]);
  s.addText("Thank you!",{x:0.6,y:0.9,w:7,h:1.4,fontFace:H,fontSize:80,color:INK,margin:0,valign:"top"});
  s.addText("GrokBalls",{x:0.6,y:2.45,w:7,h:0.9,fontFace:H,fontSize:44,color:INK,margin:0,valign:"top"});
  card(s,0.6,3.55,6.4,1.1,CLOUD,{off:0.1});
  s.addText("Your desk buddy that has your back.",{x:0.6,y:3.55,w:6.4,h:1.1,fontFace:B,bold:true,fontSize:22,color:INK,align:"center",valign:"middle",margin:0});
  pill(s,"Powered by Grok Bot",0.6,5.1,3.0,CORAL,-2,INK,16);
  body(s,"Questions? [TEAM NAME]  |  [TEAM TO FILL: contacts and repo link]",0.6,6.05,6.6,0.7,14,INK,true);
  pic(s,"GrokBalls_hero_v3_A_mascot-hero.jpg",7.75,0.9,4.9,4.9);
}
pres.writeFile({fileName:"/workspace/slides/grokballs-v3/GrokBalls_Pitch_v3.pptx"}).then(()=>console.log("ok"));
