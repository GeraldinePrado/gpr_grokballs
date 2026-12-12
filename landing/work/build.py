
import base64, io, re, os, shutil
from PIL import Image
B="/workspace/18_grokballs_hackaton"; W=B+"/landing/work"
def jpg(src,w,q=84):
    im=Image.open(src).convert("RGB")
    if im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    b=io.BytesIO(); im.save(b,"JPEG",quality=q,optimize=True,progressive=True); return b.getvalue()
def png(src,w):
    im=Image.open(src).convert("RGBA")
    if im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    b=io.BytesIO(); im.save(b,"PNG",optimize=True); return b.getvalue()
R=B+"/brand_v3/renders/"; K=B+"/brand_v03_kit/"; P=B+"/previews/"
imgs={
 "wordmark":("png",png(K+"grokballs-wordmark-official.png",900)),
 "pebble-hero":("jpg",jpg(R+"grokballs_pebble_hero.jpg",900)),
 "desk":("jpg",jpg(R+"grokballs_pebble_desk_nudge.jpg",1100)),
 "peek":("jpg",jpg(R+"grokballs_peek_hero.jpg",760)),
 "expr":("jpg",jpg(R+"grokballs_expressions_8.jpg",900)),
 "ui-alert":("jpg",jpg(P+"app-ui-alert.png",1300,86)),
 "ui-cheer":("jpg",jpg(P+"app-ui-cheer.png",1300,86)),
}
logo=open(K+"grokballs-primary-light.svg","rb").read()
imgs["logo-light"]=("svg",logo)
mime={"png":"image/png","jpg":"image/jpeg","svg":"image/svg+xml"}
fonts={f:open(W+"/"+f,"rb").read() for f in ["fredoka-700.woff","dmsans-var.woff","plexmono-Regular.woff","plexmono-Medium.woff"]}
INK="#101114";CL="#F7F6F2"
def pebble(state, uid):
    acc={"idle":"#C8F542","nudge":"#FF6B4A","cheer":"#C8F542","listen":"#5CC8FF","rest":"#A99BFF","love":"#FF6B4A"}[state]
    shell="M120 20 C91 20 64 52 42 88 C18 126 17 163 37 185 C51 201 78 205 120 205 C162 205 189 201 203 185 C223 163 222 126 198 88 C176 52 149 20 120 20Z"
    face="M120 42 C96 42 75 68 55 99 C38 126 33 154 49 172 C60 185 88 189 120 189 C152 189 180 185 191 172 C207 154 202 126 185 99 C165 68 144 42 120 42Z"
    if state=="idle": e='<g class="eyes-idle"><rect x="86" y="106" width="20" height="38" rx="10" fill="%s"/><rect x="134" y="106" width="20" height="38" rx="10" fill="%s"/></g>'%(CL,CL)
    elif state=="listen": e='<rect x="84" y="98" width="24" height="52" rx="12" fill="#5CC8FF"/><rect x="132" y="98" width="24" height="52" rx="12" fill="#5CC8FF"/>'
    elif state=="nudge": e='<g fill="none" stroke="#FF6B4A" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M82 110 L106 126 L82 142"/><path d="M158 110 L134 126 L158 142"/></g>'
    elif state=="cheer": e='<g fill="none" stroke="#C8F542" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M82 138 L95 114 L108 138"/><path d="M132 138 L145 114 L158 138"/></g>'
    elif state=="rest": e='<g fill="none" stroke="#A99BFF" stroke-width="8" stroke-linecap="round"><path d="M82 124 Q95 142 108 124"/><path d="M132 124 Q145 142 158 124"/></g><g fill="#A99BFF" font-family="Fredoka" font-weight="700" font-size="22"><text x="170" y="86">z</text><text x="186" y="68" font-size="16">z</text></g>'
    else:
        h="M0 -8 C-6 -16 -20 -10 -14 2 C-11 8 -4 12 0 17 C4 12 11 8 14 2 C20 -10 6 -16 0 -8Z"
        e='<g fill="#FF6B4A" transform="translate(95 128) scale(.9)"><path d="%s"/></g><g fill="#FF6B4A" transform="translate(145 128) scale(.9)"><path d="%s"/></g>'%(h,h)
    return ('<svg viewBox="0 0 240 240" role="img" aria-label="Pebble, %s state"><path d="%s" transform="translate(6 8)" fill="%s"/><path d="%s" fill="%s" stroke="%s" stroke-width="3"/><path d="%s" fill="%s"/>%s</svg>')%(state,shell,acc,shell,CL,INK,face,INK,e)
tpl=open(W+"/template.html").read()
def build(mode, out_html, assets_dir=None):
    t=tpl
    def img(m):
        n=m.group(1); k,d=imgs[n]
        if mode=="single": return "data:%s;base64,%s"%(mime[k],base64.b64encode(d).decode())
        fn=n+"."+k; open(assets_dir+"/"+fn,"wb").write(d); return "assets/"+fn
    t=re.sub(r"\{\{img:([\w-]+)\}\}",img,t)
    def font(m):
        n=m.group(1)
        if mode=="single": return "data:font/woff;base64,"+base64.b64encode(fonts[n]).decode()
        open(assets_dir+"/"+n,"wb").write(fonts[n]); return "assets/"+n
    t=re.sub(r"\{\{font:([\w.-]+)\}\}",font,t)
    t=re.sub(r"\{\{pebble:(\w+)\}\}",lambda m:pebble(m.group(1),0),t)
    open(out_html,"w",encoding="utf-8").write(t)
L=B+"/landing"
build("single",L+"/GrokBalls_Landing_v1.html")
os.makedirs(L+"/v1/assets",exist_ok=True)
build("folder",L+"/v1/index.html",L+"/v1/assets")
print(os.path.getsize(L+"/GrokBalls_Landing_v1.html"))
