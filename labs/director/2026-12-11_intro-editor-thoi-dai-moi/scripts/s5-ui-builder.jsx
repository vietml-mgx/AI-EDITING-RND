// Dựng comp 'S5 UI': panel + 3 thẻ (icon + nhãn một dòng) sáng lần lượt 0,6/1,2/1,8 s, sáng đủ từ 2,4 s, thanh tiến trình
// Dùng qua Surehand MCP (aeRunScript): nối file thư viện ae-lib.jsx phía trước rồi chạy.
// Không kèm project .aep, asset Envato hay ảnh của chủ dự án.


function glow(L,rad,inten){ var gl=L.property("ADBE Effect Parade").addProperty("ADBE Glo2"); try{ gl.property("ADBE Glo2-0002").setValue(45); gl.property("ADBE Glo2-0003").setValue(rad); gl.property("ADBE Glo2-0004").setValue(inten);}catch(e){} return gl; }
var cgc=C("Corner gradient Comp 1"); rmLayer(cgc,"S5 UI");
var old=C("S5 UI"); if(old) old.remove();
var u=app.project.items.addComp("S5 UI",4096,2304,1,13.28,25); var o=[];
var PUR=[0.55,0.38,0.96], LPUR=[0.63,0.47,1], CARD=[0.115,0.145,0.215], TILE=[0.20,0.24,0.34];
var CX=[966,2048,3130], CY=1050, CW=1016, CH=1160, ACT=[0.6,1.2,1.8], LAB=["T\u01b0 duy k\u1ec3 chuy\u1ec7n","Ch\u1eef & chuy\u1ec3n \u0111\u1ed9ng","\u00c2m thanh & m\u00e0u"], TS=340, TY=-125, LY=265, FS=96;
var pn=u.layers.addShape(); pn.name="panel"; var g=grp(pn,"p"); rect(g,[3456,1940],84); strk(g,[1,1,1],5,26); fil(g,[0.09,0.11,0.17],72); pn.transform.position.setValue([2048,1150]);
var tb=u.layers.addShape(); tb.name="track base"; g=grp(tb,"t"); rect(g,[3156,18],9); fil(g,[1,1,1],12); tb.transform.position.setValue([2048,1880]);
var tf=u.layers.addShape(); tf.name="track fill"; g=grp(tf,"t"); var rr=rect(g,[3156,18],9); rr.property("ADBE Vector Rect Position").setValue([1578,0]); fil(g,LPUR); tf.transform.position.setValue([470,1880]); glow(tf,30,0.7);
keys(tf.transform.scale,[[ACT[0],[0,100,100],33,40],[ACT[0]+0.5,[33.33,100,100],80,40],[ACT[1],[33.33,100,100],33,40],[ACT[1]+0.5,[66.66,100,100],80,40],[ACT[2],[66.66,100,100],33,40],[ACT[2]+0.5,[100,100,100],80,33]]);
for(var i=0;i<3;i++){ var t0=0.10+i*0.10, a=ACT[i], nx=(i<2)?ACT[i+1]:null;
 var cd=u.layers.addShape(); cd.name="card "+(i+1); g=grp(cd,"c"); rect(g,[CW,CH],72); strk(g,[1,1,1],4,22); fil(g,CARD); cd.transform.position.setValue([CX[i],CY]); keys(cd.transform.opacity,[[t0,0],[t0+0.18,100]]);
 var hl=u.layers.addShape(); hl.name="hl "+(i+1); g=grp(hl,"h"); rect(g,[CW,CH],72); strk(g,LPUR,10); hl.transform.position.setValue([CX[i],CY]); glow(hl,40,0.8); hl.parent=cd;
 var ok=[[a,0,33,40],[a+0.22,100,70,33]]; if(nx){ ok.push([nx,100,33,40]); ok.push([nx+0.3,30,70,33]); ok.push([2.15,30,33,40]); ok.push([2.4,100,70,33]); } keys(hl.transform.opacity,ok);
 var tl=u.layers.addShape(); tl.name="tile "+(i+1); g=grp(tl,"t"); rect(g,[TS,TS],86); fil(g,TILE); tl.transform.position.setValue([CX[i],CY+TY]); tl.parent=cd; keys(tl.transform.opacity,[[t0,0],[t0+0.18,100]]);
 var tp=u.layers.addShape(); tp.name="tile on "+(i+1); g=grp(tp,"t"); rect(g,[TS,TS],86); fil(g,PUR); tp.transform.position.setValue([CX[i],CY+TY]);
 var rp=tp.property("ADBE Effect Parade").addProperty("ADBE Ramp"); rp.property(1).setValue([CX[i],CY+TY-TS/2]); rp.property(2).setValue([0.74,0.62,1,1]); rp.property(3).setValue([CX[i],CY+TY+TS/2]); rp.property(4).setValue([0.44,0.26,0.90,1]);
 tp.parent=cd; keys(tp.transform.opacity,[[a,0,33,40],[a+0.22,100,70,33]]);
 if(i==0){ var ic=u.layers.addShape(); ic.name="icon 1"; g=grp(ic,"frame"); rect(g,[196,146],34); strk(g,[1,1,1],15); var g2=grp(ic,"play"); pth(g2,[[-22,-33],[35,0],[-22,33]],true); fil(g2,[1,1,1]); strk(g2,[1,1,1],8); ic.transform.position.setValue([CX[i],CY+TY]); ic.parent=cd; keys(ic.transform.opacity,[[t0,0],[t0+0.18,100]]); }
 if(i==1){ var tx=u.layers.addText("Aa"); tx.name="icon 2"; var tp2=tx.property("ADBE Text Properties").property("ADBE Text Document"); var d=tp2.value; d.font="SFProDisplay-Semibold"; d.fontSize=178; d.fillColor=[1,1,1]; d.justification=ParagraphJustification.CENTER_JUSTIFY; d.tracking=-20; tp2.setValue(d); var r=tx.sourceRectAtTime(0,false); tx.transform.anchorPoint.setValue([r.left+r.width/2,r.top+r.height/2]); tx.transform.position.setValue([CX[i],CY+TY]); tx.parent=cd; keys(tx.transform.opacity,[[t0,0],[t0+0.18,100]]); }
 if(i==2){ var ic3=u.layers.addShape(); ic3.name="icon 3"; var hs=[70,136,194,114,62]; for(var b=0;b<5;b++){ g=grp(ic3,"b"+b); var rb=rect(g,[26,hs[b]],13); rb.property("ADBE Vector Rect Position").setValue([-92+b*46,0]); fil(g,[1,1,1]); } ic3.transform.position.setValue([CX[i],CY+TY]); ic3.parent=cd; keys(ic3.transform.opacity,[[t0,0],[t0+0.18,100]]); }
 var lb=u.layers.addText(LAB[i]); lb.name="label "+(i+1); var lp=lb.property("ADBE Text Properties").property("ADBE Text Document"); var ld=lp.value; ld.font="SFProDisplay-Semibold"; ld.fontSize=FS; ld.fillColor=[1,1,1]; ld.justification=ParagraphJustification.CENTER_JUSTIFY; ld.tracking=-20; lp.setValue(ld); var lr=lb.sourceRectAtTime(0,false);
 lb.transform.anchorPoint.setValue([lr.left+lr.width/2,-33]); lb.transform.position.setValue([CX[i],CY+LY+ (FS*0.0)]); lb.parent=cd; keys(lb.transform.opacity,[[t0,0],[t0+0.18,58],[a,58,33,40],[a+0.3,100,70,33]]); o.push("label "+i+" w "+Math.round(lr.width)+" h "+Math.round(lr.height));
 keys(cd.transform.scale,[[t0,[84,84,100],33,20],[t0+0.34,[100,100,100],88,33],[a,[100,100,100],33,50],[a+0.16,[103,103,100],70,50],[a+0.45,[100,100,100],70,33]]);
}
cgc.layer("Web-Feathers").enabled=false; var nl=cgc.layers.add(u); nl.name="S5 UI"; nl.startTime=0; nl.transform.scale.setValue([108,108,100]);
return o.join("\n");
