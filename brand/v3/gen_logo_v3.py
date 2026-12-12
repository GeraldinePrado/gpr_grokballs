
import os, subprocess
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import cairosvg
B="/workspace/18_grokballs_hackaton/brand_v3/logo"
os.makedirs(B,exist_ok=True)
src="/usr/share/fonts/truetype/sand-box/google/Fredoka/Fredoka-VariableFont_wdth,wght.ttf"
f=TTFont(src); f=instantiateVariableFont(f,{"wght":700,"wdth":100}); f.save(B+"/Fredoka-Bold-static.ttf")
gs=f.getGlyphSet(); cmap=f.getBestCmap(); upm=f["head"].unitsPerEm; hmtx=f["hmtx"]
def text_path(txt,size,x0,y0):
    s=size/upm; x=x0; paths=[]; spans=[]
    for ch in txt:
        g=cmap[ord(ch)]; pen=SVGPathPen(gs); tp=TransformPen(pen,(s,0,0,-s,x,y0)); gs[g].draw(tp)
        adv=hmtx[g][0]*s; spans.append((x,x+adv)); paths.append(pen.getCommands()); x+=adv
    return " ".join(paths), spans, x
INK="#101114"; CLOUD="#F7F6F2"; LIME="#C8F542"; LILAC="#A99BFF"; EYE="#FFF4D6"
PEB="M100 20 C128 20 148 44 166 86 C184 128 192 176 146 184 C120 188 80 188 54 184 C8 176 16 128 34 86 C52 44 72 20 100 20 Z"
BLOB="M120 10 C150 0 188 14 192 46 C196 76 176 96 150 92 C124 88 104 70 104 46 C104 28 108 14 120 10 Z"
def icon(tx,ty,sc,body=INK,eyes=EYE,blob=True):
    g=f'<g transform="translate({tx},{ty}) scale({sc})">'
    if blob: g+=f'<path d="{BLOB}" fill="{LIME}"/>'
    g+=f'<path d="{PEB}" fill="{body}"/>'
    g+=f'<rect x="72" y="92" width="18" height="40" rx="9" fill="{eyes}"/><rect x="110" y="92" width="18" height="40" rx="9" fill="{eyes}"/>'
    return g+'</g>'
def wordmark(x0,base,size):
    d,sp,xe=text_path("GrokBalls",size,x0,base)
    bx0=sp[4][0]-size*0.06; bx1=sp[8][1]+size*0.06
    hl=f'<rect x="{bx0:.1f}" y="{base-size*0.52:.1f}" width="{bx1-bx0:.1f}" height="{size*0.42:.1f}" rx="{size*0.2:.1f}" fill="{LIME}" transform="rotate(-2 {(bx0+bx1)/2:.1f} {base-size*0.3:.1f})"/>'
    bl=x0-size*0.05; bt=base-size*0.78
    burst=''.join(f'<line x1="{bl+dx1:.1f}" y1="{bt+dy1:.1f}" x2="{bl+dx2:.1f}" y2="{bt+dy2:.1f}" stroke="{INK}" stroke-width="{size*0.05:.1f}" stroke-linecap="round"/>' for dx1,dy1,dx2,dy2 in [(-size*0.02,-size*0.02,-size*0.14,-size*0.12),(size*0.1,-size*0.06,size*0.1,-size*0.2),(-size*0.06,size*0.1,-size*0.2,size*0.08)])
    return hl+burst+f'<path d="{d}" fill="{INK}"/>', xe
def save(name,w,h,body,bg=None):
    rect=f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ''
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{rect}{body}</svg>'
    open(f"{B}/{name}.svg","w").write(svg); cairosvg.svg2png(bytestring=svg.encode(),write_to=f"{B}/{name}.png",output_width=w*2,output_height=h*2)
# horizontal
wm,xe=wordmark(300,190,150)
save("grokballs-logo-horizontal",1180,280,icon(30,30,1.1)+wm)
save("grokballs-logo-horizontal-on-cloud",1180,280,icon(30,30,1.1)+wm,CLOUD)
# stacked
wm2,xe2=wordmark(0,0,130)
w2=xe2
st=icon(260,20,1.2)+f'<g transform="translate({(700-w2)/2:.1f},390)">{wm2}</g>'
save("grokballs-logo-stacked",700,450,st); save("grokballs-logo-stacked-on-cloud",700,450,st,CLOUD)
save("grokballs-icon",240,240,icon(10,20,1.05))
# app icons 512
def app(name,bg,body,eyes,blob=False):
    svg_body=f'<rect width="512" height="512" rx="112" fill="{bg}"/>'+icon(106,96,1.5,body,eyes,blob)
    save(name,512,512,svg_body)
app("app-icon-lime",LIME,INK,EYE)
app("app-icon-black",INK,CLOUD,INK)
app("app-icon-lilac",LILAC,"#FFFFFF",INK)
print(sorted(os.listdir(B)))
