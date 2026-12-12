
const pptxgen=require("pptxgenjs"); const fs=require("fs");
const pres=new pptxgen(); pres.layout="LAYOUT_WIDE"; pres.title="GrokBalls Pitch v12"; pres.author="Team GrokBalls";
const INK="101114",CLOUD="F7F6F2",LIME="C8F542",CORAL="FF6B4A",SKY="5CC8FF",LILAC="A99BFF",WHITE="FFFFFF",MUTED="5B5E66";
const LIMET="EEF9CF",LILT="E9E5FF",SKYT="DDF3FF",CORT="FFE3DB";
const H="Fredoka",B="DM Sans",M="IBM Plex Mono";
const KW="/workspace/18_grokballs_hackaton/brand_v03_kit/", R="/workspace/18_grokballs_hackaton/brand_v3/renders/grokballs_", K="/workspace/18_grokballs_hackaton/brand_v03_kit/png/";
const MV=K+"mathieu_v11/";
const S=JSON.parse(fs.readFileSync("/workspace/18_grokballs_hackaton/slides/v12_script.json","utf8"));
const TOTAL=11;
const sh=()=>({type:"outer",color:"101114",blur:12,offset:3,angle:90,opacity:0.10});
function card(s,x,y,w,h,fill=WHITE,r=0.22){ s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y,w,h,fill:{color:fill},line:{color:fill,width:0},rectRadius:r,shadow:sh()}); }
function dcard(s,x,y,w,h){ s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y,w,h,fill:{color:WHITE,transparency:30},line:{color:"B9B4A8",width:1.5,dashType:"dash"},rectRadius:0.22}); }
function title(s,t,w=12.1,fs=38){ s.addText(t,{x:0.6,y:0.45,w,h:0.9,fontFace:H,bold:true,fontSize:fs,color:INK,margin:0,valign:"top"}); }
function chip(s,t,x,y,w,fill,fs=13,color=INK){ s.addText(t,{x,y,w,h:0.42,shape:pres.shapes.ROUNDED_RECTANGLE,rectRadius:0.21,fill:{color:fill},line:{color:fill,width:0},fontFace:B,bold:true,fontSize:fs,color,align:"center",valign:"middle",margin:0}); }
function mono(s,t,x,y,w,fill=INK,color=LIME,fs=11){ s.addText(t,{x,y,w,h:0.36,shape:pres.shapes.ROUNDED_RECTANGLE,rectRadius:0.08,fill:{color:fill},line:{color:fill,width:0},fontFace:M,fontSize:fs,color,align:"left",valign:"middle",margin:4}); }
function body(s,t,x,y,w,h,fs=16,color=INK,bold=false){ s.addText(t,{x,y,w,h,fontFace:B,fontSize:fs,color,margin:0,valign:"top",bold}); }
function head(s,t,x,y,w,fs=24){ s.addText(t,{x,y,w,h:0.5,fontFace:H,bold:true,fontSize:fs,color:INK,margin:0,valign:"top"}); }
function img(s,f,x,y,w,h){ s.addImage({path:f,x,y,w,h}); }
function foot(s,n){ img(s,MV+"icon_front.png",0.58,6.88,0.42,0.42); s.addText("GrokBalls v12  ·  Powered by Grok Bot  ·  device design renders by Mathieu, prototype in progress",{x:1.05,y:6.95,w:8,h:0.3,fontFace:B,fontSize:11,bold:true,color:MUTED,margin:0});
  s.addText(String(n).padStart(2,"0")+" / "+TOTAL,{x:11.2,y:6.95,w:1.5,h:0.3,fontFace:M,fontSize:11,color:MUTED,align:"right",margin:0}); }
function base(n,bg=CLOUD){ const s=pres.addSlide(); s.background={color:bg}; foot(s,n); s.addNotes(S[n-1]); return s; }
function arrow(s,x,y){ s.addText("→",{x,y,w:0.4,h:0.5,fontFace:B,bold:true,fontSize:24,color:INK,align:"center",margin:0}); }
function tf(s){ chip(s,"[TEAM TO FILL]",10.3,0.5,2.4,CORAL,12,WHITE); }


function render(s,t,x,y){ s.addText(t,{x,y,w:2.6,h:0.3,fontFace:M,fontSize:10,color:MUTED,margin:0}); }
// 1 cover
{ const s=base(1);
  img(s,KW+"grokballs-wordmark-official.png",0.55,0.28,6.0,2.0);
  s.addText("Grok Bot, in the physical world.",{x:0.6,y:2.2,w:6.6,h:1.4,fontFace:H,bold:true,fontSize:40,color:INK,margin:0,valign:"top"});
  [["Focus",LIME,1.25],["Create",CORAL,1.35],["Organize",SKY,1.55],["Keep You Going",LILAC,2.15]].reduce((x,c)=>{chip(s,c[0],x,4.6,c[2],c[1],12,INK); return x+c[2]+0.12;},0.6);
  mono(s,"STATUS: IDLE · posture 92 · Grok Bot online",0.6,5.35,4.6);
  body(s,"Grok Bot Hackathon · Chiang Mai · 12 Dec 2026",0.6,6.0,7,0.3,13,MUTED,true);
  body(s,"The GrokBalls team · Mathieu, Robin and Geraldine",0.6,6.35,7,0.3,13,INK,true);
  card(s,7.6,0.55,5.15,6.1,LIMET,0.3);
  img(s,MV+"hero_front_limet.jpg",7.85,0.8,4.65,4.65);
  s.addText("GROKBALLS DEVICE · design render by Mathieu",{x:7.85,y:5.85,w:4.65,h:0.4,fontFace:M,fontSize:11,color:INK,align:"center",margin:0});
}
// 2 problem
{ const s=base(2);
  title(s,"Grok Bot lives online. We sit too long.");
  card(s,0.6,1.6,5.2,2.3,WHITE); head(s,"Grok Bot",0.9,1.8,4.6);
  body(s,"An AI teammate with its own computer. It works in the cloud around the clock and finishes jobs end to end.",0.9,2.35,4.6,1.4,16);
  card(s,0.6,4.15,5.2,2.4,LILT); head(s,"The people it helps",0.9,4.35,4.6);
  body(s,"Same posture for hours. Eyes on a screen. Breaks skipped. A phone alarm lives on the very screen we are stuck on.",0.9,4.9,4.6,1.5,16);
  card(s,6.2,1.6,6.5,4.95,WHITE,0.25);
  img(s,MV+"q_front3q_cloud.jpg",6.4,1.75,6.1,3.8125);
  mono(s,"STATUS: NUDGE · posture 62 · slouching 3s",6.4,5.85,4.3);
  body(s,"So we gave Grok Bot a body.",10.85,5.78,1.8,0.7,14,INK,true);
}
// 3 meet
{ const s=base(3);
  title(s,"Meet GrokBalls: a Grok Bot with a body.");
  [["Focus",LIME,1.25],["Create",CORAL,1.35],["Organize",SKY,1.55],["Keep You Going",LILAC,2.15]].reduce((x,c)=>{chip(s,c[0],x,1.35,c[2],c[1],12,INK); return x+c[2]+0.12;},0.6);
  card(s,0.6,2.0,4.6,4.6,LIMET,0.28); img(s,MV+"hero_front_limet.jpg",1.2,2.12,3.4,3.4);
  head(s,"Mathieu's device",0.9,5.6,4.0,24); body(s,"A 115 mm sphere with a round AMOLED face and a head that turns 180°. Hardware design by Mathieu, prototype in progress.",0.9,6.05,4.1,0.55,12.5,INK);
  card(s,5.4,2.0,2.9,4.6,LILT,0.28); img(s,K+"mathieu_faces_row.png",5.5,2.25,2.7,2.7*290/1150);
  // faces stacked: rest, break, listen, nudge
  { const faces=['e1','e2','e3','e4']; }
  head(s,"Robin's software",5.65,3.25,2.5,22); body(s,"The app that runs on the device: posture, nudges, voice and Grok Bot delegation.",5.65,3.75,2.5,1.4,12.5,INK);
  chip(s,"Device + software",5.7,5.25,2.3,INK,12,WHITE);
  chip(s,"Open source",5.7,5.78,2.3,LIME,12,INK);
  body(s,"Built to teach kids electronics and coding.",5.5,6.22,2.7,0.36,10.5,INK,true);
  const it=[["Notice","It reads how you sit, and for how long.",SKYT],["Nudge","A short, kind line out loud when you slouch or sit too long.",CORT],["Cheer","It celebrates when you stand up and move.",LIMET]];
  it.forEach((a,i)=>{ const y=2.0+i*1.52; card(s,8.55,y,4.15,1.38,a[2]); head(s,a[0],8.8,y+0.12,3.6,20); body(s,a[1],8.8,y+0.6,3.7,0.7,13.5); });
  chip(s,"Not an alarm. A friend.",8.55,6.58,4.15,INK,13,WHITE);
}
// 4 how
{ const s=base(4);
  title(s,"How it works: notice, nudge, cheer, delegate.");
  const st=[["1  Notice","Pose model + timers","A camera gives a posture score from 0 to 100. A sitting timer counts time on the chair.","STATUS: IDLE · posture 88",LIMET],["2  Nudge","Slouch or sit too long","Score under 75 for 3 seconds: the ring turns red and it speaks. Sitting limit is your setting: 60 min or 2 hrs.","STATUS: ALERT · posture 62",CORT],["3  Cheer","Stand up and move","Five minutes of moving and it celebrates, then resets the timer. Scoring pauses while you stretch.","STATUS: HAPPY · timer reset",LIMET],["4  Delegate","Voice + Grok Bot","Hold space and ask. A Grok bot does the work and the robot reads the answer aloud.","STATUS: SPEAKING",SKYT]];
  st.forEach((a,i)=>{ const x=0.6+i*3.12; card(s,x,1.6,2.8,4.1,a[4]);
    head(s,a[0],x+0.22,1.8,2.4,24); body(s,a[1],x+0.22,2.4,2.4,0.4,15,INK,true); body(s,a[2],x+0.22,2.9,2.4,2.2,13.5);
    mono(s,a[3],x+0.18,5.1,2.44,INK,LIME,10);
    if(i<3) arrow(s,x+2.78,3.3); });
  card(s,0.6,6.0,12.1,0.62,WHITE); s.addText("Calibrate once while sitting up straight, then it tracks your posture and sitting time all day.",{x:0.6,y:6.0,w:12.1,h:0.62,fontFace:B,bold:true,fontSize:15,color:INK,align:"center",valign:"middle",margin:0});
}
// 5 hardware
{ const s=base(5);
  title(s,"The device, by Mathieu",9.3); chip(s,"Prototype in progress",9.9,0.5,2.8,LIME,12,INK);
  body(s,"Hardware design by Mathieu · Software and Hardware Dev",0.6,1.3,8,0.4,15,MUTED,true);
  card(s,0.6,1.8,3.5,4.9,WHITE,0.22);
  img(s,MV+"front_limet.jpg",0.8,1.98,3.1,3.1);
  s.addText("Sphere · Ø115 mm · H 103.5 mm",{x:0.7,y:5.2,w:3.3,h:0.3,fontFace:M,fontSize:10,color:INK,align:"center",margin:0});
  body(s,"Mathieu's product render. Design render, prototype in progress.",0.75,5.55,3.2,0.8,12,MUTED);
  card(s,4.3,1.8,4.2,4.9,LIMET);
  head(s,"Today: laptop demo",4.55,1.98,3.8,22);
  body(s,"Our live demo is Robin's app on a laptop. The webcam is the eyes, the screen is the face with a glowing state ring, and the speaker is the voice. This app is what will run on the device.",4.55,2.55,3.75,2.2,14.5);
  mono(s,"INPUT: webcam · MediaPipe Pose",4.55,4.75,3.7,INK,LIME,10);
  img(s,MV+"q_cloud.jpg",4.55,5.25,1.25,1.25); body(s,"One product: Mathieu's device, Robin's software.",5.9,5.45,2.5,1.0,13,INK,true);
  card(s,8.7,1.8,4.0,2.35,SKYT);
  head(s,"Device sensors",8.92,1.95,3.6,20);
  body(s,"OV2640 camera, 4 MEMS microphones, a round 1.75 inch AMOLED face, and a Hall sensor for the head position.",8.92,2.5,3.6,1.55,13.5);
  card(s,8.7,4.35,4.0,2.35,LILT);
  head(s,"Board, motion, power",8.92,4.5,3.6,20);
  body(s,"ESP32-S3 with Wi-Fi and Bluetooth. Head pans 180° on a stepper motor. 8 LED status ring, 2 buttons, speaker, 1600 mAh battery, USB-C.",8.92,5.02,3.6,1.6,13.5);
}
// 6 software
{ const s=base(6);
  title(s,"The software flow",9.5); chip(s,"Software by Robin",10.1,0.5,2.6,LIME,13,INK);
  const bx=[["GrokBalls device","Mathieu's sphere, running Robin's app. Senses posture and sitting time, shows its face and a glowing state ring, and talks with subtitles.",LIMET,"device"],["Node server","The hub. Routes jobs, holds the keys, streams events and reads task answers aloud.",WHITE,"server"],["Voice agent","Listens while you hold space, speaks replies, and hands jobs on. Pick a voice or clone yours.",SKYT,"voice"],["Grok Bot","Does the real work, like drafting a message, and sends the answer back to GrokBalls.",CORT,"grok bot"]];
  bx.forEach((b,i)=>{ const x=0.6+i*3.12; card(s,x,1.55,2.8,3.75,b[2]);
    mono(s,"STEP 0"+(i+1)+" · "+b[3],x+0.2,1.75,2.4,INK,LIME,10);
    head(s,b[0],x+0.22,2.3,2.4,24); body(s,b[1],x+0.22,2.9,2.4,2.3,14);
    if(i<3) arrow(s,x+2.78,3.2); });
  card(s,0.6,5.6,12.1,0.95,WHITE); s.addText("Your voice becomes a job, Grok Bot does it, and GrokBalls says the answer out loud. A direct Grok API path is the backup.",{x:0.85,y:5.6,w:11.6,h:0.95,fontFace:B,bold:true,fontSize:15,color:INK,align:"center",valign:"middle",margin:0});
}
// 7 features
{ const s=base(7);
  title(s,"Inside the app today.");
  
  const f=[["Posture gauge","A curved 0 to 100 gauge and a 5 minute sparkline.",SKYT,"gauge · sparkline"],["Sitting timer","Counts sitting time. Stretch reminder is your setting: 60 min or 2 hrs.",CORT,"sit 60 min / 2 h → alert"],["Celebration","Five minutes of moving gives a celebration and a reset.",LIMET,"move 5:00 → cheer"],["Session stats","Slouch count, best good streak and average score.",LILT,"slouch_count · avg"],["Task cards","Bot avatars, a 3-step progress line and a running timer.",WHITE,"step 2 of 3 · 0:14"],["Thumbs up or down","Hold a thumb to approve a drafted message.",LIMET,"approve · decline"],["Voice picker + clone","Choose a voice or clone yours from a 12 second recording.",LILT,"voice · 12 s clone"],["Look","Hold up a sketch. It describes it and can send it to Research Grok.",SKYT,"look · describe"]];
  f.forEach((a,i)=>{ const x=0.6+(i%4)*3.12, y=1.5+Math.floor(i/4)*2.55; card(s,x,y,2.8,2.35,a[2]); head(s,a[0],x+0.2,y+0.15,2.4,18); body(s,a[1],x+0.2,y+0.7,2.4,1.1,13); mono(s,a[3],x+0.15,y+1.85,2.5,INK,LIME,9); });
}
// 8 demo
{ const s=base(8);
  title(s,"Live demo: watch it nudge, cheer and delegate.",12.1,34);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:0.6,y:1.45,w:5.5,h:4.05,fill:{color:INK},line:{color:INK,width:0},rectRadius:0.22,shadow:sh()});
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:0.78,y:1.63,w:5.14,h:3.69,fill:{color:INK},line:{color:"3A3C44",width:1.25,dashType:"dash"},rectRadius:0.16});
  img(s,MV+"play_icon.png",2.88,2.25,0.95,0.95);
  
  s.addText("Demo video by Robin: coming",{x:0.85,y:3.35,w:5.0,h:0.5,fontFace:H,bold:true,fontSize:22,color:CLOUD,align:"center",margin:0});
  s.addText("Recorded demo of the software. Swap this slot for the video when it arrives.",{x:1.0,y:3.88,w:4.7,h:0.6,fontFace:B,fontSize:12,color:"B9B4A8",align:"center",margin:0});
  s.addText("VIDEO SLOT · 16:9",{x:0.95,y:4.85,w:2.2,h:0.3,fontFace:M,fontSize:9,color:LIME,margin:0});
  card(s,6.3,1.45,2.45,2.45,WHITE,0.14); img(s,K+"ui_alert_crop.png",6.4,1.55,2.25,2.25*700/770); mono(s,"ALERT · nudge",6.4,3.55,1.7,INK,CORAL,8);
  card(s,6.3,4.05,2.45,2.45,WHITE,0.14); img(s,K+"ui_cheer_crop.png",6.4,4.15,2.25,2.25*700/770); mono(s,"HAPPY · cheer",6.4,6.15,1.7,INK,LIME,8);
  const st=[["Calibrate","Sit up straight, press Calibrate.",SKYT,"CALIBRATING · 3s"],["Slouch, then nudge","Ring turns red, it says sit up.",CORT,"ALERT · posture 62"],["Stand and move","It celebrates and resets the timer.",LIMET,"HAPPY · timer reset"],["Ask, draft, thumbs up","A Grok bot drafts it. Thumbs up approves.",LILT,"THINKING · task sent"]];
  st.forEach((a,i)=>{ const y=1.45+i*1.27; card(s,8.95,y,3.75,1.15,a[2],0.16); s.addText((i+1)+"  "+a[0],{x:9.1,y:y+0.08,w:3.5,h:0.35,fontFace:H,bold:true,fontSize:15,color:INK,margin:0}); body(s,a[1],9.1,y+0.45,3.5,0.3,11,INK); s.addText(a[3],{x:9.1,y:y+0.78,w:3.5,h:0.22,fontFace:M,fontSize:8,color:MUTED,margin:0}); });
  body(s,"Fallback: real screenshots of Robin's app. Camera view hidden, states triggered for the picture.",0.6,6.5,8.2,0.3,11,MUTED);
}
// 9 why
{ const s=base(9);
  title(s,"Why give a Bot a body? Software gets ignored.");
  card(s,0.6,1.6,3.9,4.35,WHITE); head(s,"Phone or app alert",0.9,1.8,3.4,22);
  ["Lives on the screen you are stuck on","Easy to swipe away","One-way ping"].forEach((t,i)=>{ s.addText("✕",{x:0.9,y:2.5+i*1.0,w:0.3,h:0.4,fontFace:B,bold:true,fontSize:16,color:CORAL,margin:0}); body(s,t,1.25,2.5+i*1.0,3.0,0.9,16); });
  card(s,4.75,1.6,3.85,4.35,WHITE); img(s,MV+"faces_labeled.png",5.33,1.72,2.7,2.7*848/708);
  s.addText("AMOLED face · Mathieu's expression design",{x:4.75,y:5.1,w:3.85,h:0.4,fontFace:M,fontSize:11,color:INK,align:"center",margin:0});
  card(s,8.85,1.6,3.85,4.35,LIMET); head(s,"GrokBalls",9.15,1.8,3.4,22);
  ["Sits in your line of sight","Has a face, easy to like","A real Grok Bot you can talk back to"].forEach((t,i)=>{ s.addText("✓",{x:9.15,y:2.5+i*1.0,w:0.3,h:0.4,fontFace:B,bold:true,fontSize:16,color:INK,margin:0}); body(s,t,9.5,2.5+i*1.0,3.0,0.9,16); });
  body(s,"How it decides: in Robin's app, a posture score below 75 for 3 seconds triggers a nudge.",0.6,6.25,12.1,0.4,14,INK,true);
}
// 10 next
{ const s=base(10);
  title(s,"Where it goes next.");
  const st=[["More jobs","Food ordering, errands and meeting notes, through Grok Bot.",WHITE],["More care","Eye breaks and phone-distraction alerts.",LIMET],["Open source","Open to everyone, to teach children electronics and programming.",LILT]];
  st.forEach((a,i)=>{ const y=1.55+i*1.55; card(s,0.6,y,6.6,1.38,a[2]); head(s,a[0],0.9,y+0.15,6.0,22); body(s,a[1],0.9,y+0.68,6.0,0.6,16); });
  card(s,7.55,1.55,5.15,4.5,WHITE,0.25); img(s,MV+"device_wordmark.jpg",7.75,1.7,4.75,4.75*1070/1425);
  body(s,"The GrokBalls device with the official wordmark. Design render.",7.75,5.45,4.75,0.4,13,INK,true);
  body(s,"Mathieu's open hardware (KiCad boards, CAD, parts list) plus Robin's app make a hands-on learning kit.",0.6,6.3,12.1,0.4,16,INK,true);
}
// 11 close (Ink)
{ const s=pres.addSlide(); s.background={color:INK}; s.addNotes(S[10]);
  img(s,MV+"icon_front.png",0.58,6.83,0.42,0.42); s.addText("GrokBalls v12  ·  Powered by Grok Bot",{x:1.05,y:6.95,w:6,h:0.3,fontFace:B,fontSize:11,bold:true,color:"B9B4A8",margin:0}); s.addText("11 / 11",{x:11.2,y:6.95,w:1.5,h:0.3,fontFace:M,fontSize:11,color:"B9B4A8",align:"right",margin:0});
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:0.55,y:0.42,w:6.3,h:2.1,fill:{color:CLOUD},line:{color:CLOUD,width:0},rectRadius:0.25});
  img(s,KW+"grokballs-wordmark-official.png",0.8,0.5,5.8,1.933);
  s.addText("Thank you!",{x:0.6,y:2.7,w:6.5,h:1.0,fontFace:H,bold:true,fontSize:54,color:CLOUD,margin:0});
  chip(s,"Powered by Grok Bot",0.6,4.05,2.8,LIME,14,INK);
  chip(s,"Open source · built to teach kids electronics and coding",0.6,4.58,5.3,LILAC,13,INK);
  body(s,"Questions? The GrokBalls team",0.6,5.2,6.6,0.35,14,CLOUD,true);
  body(s,"Mathieu · Software and Hardware Dev",0.6,5.6,6.6,0.3,12.5,CLOUD);
  body(s,"Robin · Frontend / Data      Geraldine · UI Designer / Product Design",0.6,5.9,6.8,0.3,12.5,CLOUD);
  body(s,"github.com/GeraldinePrado/gpr_grokballs",0.6,6.4,6.6,0.3,13,LIME,true);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:7.6,y:0.55,w:5.15,h:6.1,fill:{color:LIMET},line:{color:LIMET,width:0},rectRadius:0.3});
  img(s,MV+"hero_front_limet.jpg",7.85,0.8,4.65,4.65);
  s.addText("GROKBALLS DEVICE · design render by Mathieu",{x:7.85,y:5.5,w:4.65,h:0.4,fontFace:M,fontSize:12,color:INK,align:"center",margin:0});
}
pres.writeFile({fileName:"/workspace/slides/grokballs-v12/GrokBalls_Pitch_v12.pptx"}).then(()=>console.log("ok"));
