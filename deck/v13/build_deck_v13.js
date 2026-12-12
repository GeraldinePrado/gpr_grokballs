const pptxgen=require("pptxgenjs"); const fs=require("fs");
const pres=new pptxgen(); pres.layout="LAYOUT_WIDE"; pres.title="GrokBalls Pitch v13"; pres.author="Team GrokBalls";
const INK="101114",CLOUD="F7F6F2",LIME="C8F542",CORAL="FF6B4A",SKY="5CC8FF",LILAC="A99BFF",WHITE="FFFFFF",MUTED="5B5E66";
const LIMET="EEF9CF",LILT="E9E5FF",SKYT="DDF3FF",CORT="FFE3DB";
const H="Fredoka",B="DM Sans",M="IBM Plex Mono";
const KW="/workspace/18_grokballs_hackaton/brand_v03_kit/", K="/workspace/18_grokballs_hackaton/brand_v03_kit/png/";
const MV=K+"mathieu_v11/";
const S=JSON.parse(fs.readFileSync("/workspace/18_grokballs_hackaton/slides/v13_script.json","utf8"));
const TOTAL=4;
const sh=()=>({type:"outer",color:"101114",blur:12,offset:3,angle:90,opacity:0.10});
function card(s,x,y,w,h,fill=WHITE,r=0.22){ s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y,w,h,fill:{color:fill},line:{color:fill,width:0},rectRadius:r,shadow:sh()}); }
function chip(s,t,x,y,w,h,fill,fs=13,color=INK){ s.addText(t,{x,y,w,h,shape:pres.shapes.ROUNDED_RECTANGLE,rectRadius:h/2,fill:{color:fill},line:{color:fill,width:0},fontFace:B,bold:true,fontSize:fs,color,align:"center",valign:"middle",margin:0}); }
function img(s,f,x,y,w,h){ s.addImage({path:f,x,y,w,h}); }
function foot(s,n,dark=false){ const c=dark?"B9B4A8":MUTED; img(s,MV+"icon_front.png",0.58,6.88,0.42,0.42); s.addText("GrokBalls v13  ·  Powered by Grok Bot",{x:1.05,y:6.95,w:8,h:0.3,fontFace:B,fontSize:11,bold:true,color:c,margin:0});
  s.addText(String(n).padStart(2,"0")+" / 0"+TOTAL,{x:11.2,y:6.95,w:1.5,h:0.3,fontFace:M,fontSize:11,color:c,align:"right",margin:0}); }

// 1 what it is
{ const s=pres.addSlide(); s.background={color:CLOUD}; foot(s,1); s.addNotes(S[0]+String.fromCharCode(10,10)+S[1]);
  img(s,KW+"grokballs-wordmark-official.png",0.55,0.45,6.3,2.1);
  s.addText("Grok Bot, in the physical world.",{x:0.6,y:2.75,w:6.6,h:1.3,fontFace:H,bold:true,fontSize:40,color:INK,margin:0,valign:"top"});
  s.addText("A desk companion that notices, nudges, cheers and gets work done with Grok Bot.",{x:0.6,y:4.25,w:6.3,h:1.3,fontFace:B,fontSize:22,color:INK,margin:0,valign:"top"});
  [["Notice",SKYT],["Nudge",CORT],["Cheer",LIMET],["Delegate",LILT]].reduce((x,c)=>{ chip(s,c[0],x,5.75,1.45,0.5,c[1],15,INK); return x+1.57; },0.6);
  card(s,7.6,0.5,5.15,6.1,LIMET,0.3);
  img(s,MV+"hero_front_limet.jpg",7.85,0.75,4.65,4.65);
  s.addText("GROKBALLS DEVICE · design render by Mathieu",{x:7.85,y:5.6,w:4.65,h:0.4,fontFace:M,fontSize:12,color:INK,align:"center",margin:0});
}
// 2 video slots
{ const s=pres.addSlide(); s.background={color:CLOUD}; foot(s,2); s.addNotes(S[2]);
  s.addText("Watch: the hardware, then the software.",{x:0.6,y:0.4,w:12.1,h:0.8,fontFace:H,bold:true,fontSize:36,color:INK,margin:0});
  const slots=[["Video 1 · Hardware by Mathieu","Product, PCB boards, how it is built",0.6,LIME],["Video 2 · Software demo by Robin","How the app works, in use",6.85,SKY]];
  slots.forEach(a=>{ const x=a[2];
    s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y:1.6,w:5.9,h:3.32,fill:{color:INK},line:{color:INK,width:0},rectRadius:0.2,shadow:sh()});
    s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:x+0.16,y:1.76,w:5.58,h:3.0,fill:{color:INK},line:{color:"3A3C44",width:1.25,dashType:"dash"},rectRadius:0.14});
    img(s,MV+(a[3]===SKY?"play_icon_sky.png":"play_icon.png"),x+2.5,2.25,0.9,0.9);
    s.addText(a[0],{x:x+0.2,y:3.3,w:5.5,h:0.55,fontFace:H,bold:true,fontSize:24,color:CLOUD,align:"center",margin:0});
    s.addText(a[1],{x:x+0.2,y:3.9,w:5.5,h:0.4,fontFace:B,fontSize:15,color:"B9B4A8",align:"center",margin:0});
    s.addText("VIDEO SLOT · 16:9",{x:x+0.35,y:4.45,w:2.2,h:0.28,fontFace:M,fontSize:9,color:a[3],margin:0});
  });
  s.addText("Placeholders: drop each video into its slot.",{x:0.6,y:5.25,w:12.1,h:0.4,fontFace:B,fontSize:15,color:MUTED,align:"center",margin:0});
}
// 3 how it works
{ const s=pres.addSlide(); s.background={color:CLOUD}; foot(s,3); s.addNotes(S[3]);
  s.addText("How it works.",{x:0.6,y:0.4,w:12.1,h:0.8,fontFace:H,bold:true,fontSize:38,color:INK,margin:0});
  const st=[["GrokBalls","device",LIMET],["Node server","server",WHITE],["Voice agent","voice",SKYT],["Grok Bot","grok bot",CORT]];
  st.forEach((a,i)=>{ const x=0.6+i*3.15;
    card(s,x,1.6,2.7,3.55,a[2],0.24);
    s.addText("0"+(i+1),{x:x+0.2,y:1.75,w:1.0,h:0.35,fontFace:M,fontSize:13,color:MUTED,margin:0});
    if(i===0) img(s,MV+"icon_front.png",x+0.55,2.1,1.6,1.6);
    else { s.addShape(pres.shapes.OVAL,{x:x+0.6,y:2.12,w:1.5,h:1.5,fill:{color:INK},line:{color:INK,width:0}});
      const sym=["","{ }","◉","✦"][i]; s.addText(sym,{x:x+0.6,y:2.12,w:1.5,h:1.5,fontFace:M,bold:true,fontSize:i===1?34:40,color:[LIME,LIME,SKY,CORAL][i],align:"center",valign:"middle",margin:0}); }
    s.addText(a[0],{x:x+0.1,y:3.95,w:2.5,h:0.6,fontFace:H,bold:true,fontSize:26,color:INK,align:"center",margin:0});
    s.addText(a[1].toUpperCase(),{x:x+0.1,y:4.6,w:2.5,h:0.35,fontFace:M,fontSize:12,color:MUTED,align:"center",margin:0});
    if(i<3) s.addText("→",{x:x+2.7,y:3.0,w:0.45,h:0.6,fontFace:B,bold:true,fontSize:30,color:INK,align:"center",margin:0});
  });
  chip(s,"Sitting limit: your choice, 60 min or 2 hrs",3.4,5.55,6.5,0.7,LIME,20,INK);
}
// 4 close
{ const s=pres.addSlide(); s.background={color:INK}; foot(s,4,true); s.addNotes(S[4]);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:0.55,y:0.42,w:6.3,h:2.1,fill:{color:CLOUD},line:{color:CLOUD,width:0},rectRadius:0.25});
  img(s,KW+"grokballs-wordmark-official.png",0.8,0.5,5.8,1.933);
  s.addText("Thank you!",{x:0.6,y:2.7,w:6.5,h:1.0,fontFace:H,bold:true,fontSize:54,color:CLOUD,margin:0});
  chip(s,"Open source · built to teach kids electronics and coding",0.6,3.85,6.4,0.55,LILAC,15,INK);
  s.addText("The GrokBalls team",{x:0.6,y:4.65,w:6.6,h:0.35,fontFace:B,bold:true,fontSize:15,color:CLOUD,margin:0});
  s.addText("Mathieu · Software and Hardware Dev",{x:0.6,y:5.05,w:6.6,h:0.32,fontFace:B,fontSize:14,color:CLOUD,margin:0});
  s.addText("Robin · Frontend / Data      Geraldine · UI Designer / Product Design",{x:0.6,y:5.4,w:6.8,h:0.32,fontFace:B,fontSize:14,color:CLOUD,margin:0});
  s.addText("github.com/GeraldinePrado/gpr_grokballs",{x:0.6,y:5.95,w:6.6,h:0.35,fontFace:B,bold:true,fontSize:15,color:LIME,margin:0});
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:7.6,y:0.5,w:5.15,h:6.1,fill:{color:LIMET},line:{color:LIMET,width:0},rectRadius:0.3});
  img(s,MV+"hero_front_limet.jpg",7.85,0.75,4.65,4.65);
  s.addText("GROKBALLS DEVICE · design render by Mathieu",{x:7.85,y:5.6,w:4.65,h:0.4,fontFace:M,fontSize:12,color:INK,align:"center",margin:0});
}
pres.writeFile({fileName:"/workspace/slides/grokballs-v13/GrokBalls_Pitch_v13.pptx"}).then(()=>console.log("ok"));
