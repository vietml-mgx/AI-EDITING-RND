// dump-text-presets.jsx — BƯỚC 2 "học project": áp từng .ffx lên 1 text layer trong comp mới rồi đọc ngược toàn bộ cấu trúc.
// Chạy trong After Effects (qua Surehand ae_run_script hoặc File › Scripts). Sửa FFX (folder chứa .ffx), OUT (folder ghi JSON), names (tên preset không có .ffx), font.
// Đầu ra: OUT/<preset>.json (định dạng toSource: chuỗi có xuống dòng thật — khi đọc bằng Node phải thay \n trước khi eval, xem make-spec.cjs).
(function(){

var FFX='C:/Users/V2-M4/Shared/ae-rebuild/olaf-ffx/';
var OUT='C:/Users/V2-M4/Shared/ae-rebuild/dumps/';
new Folder(OUT).create();
var names=['Olaf Apple Slide','Olaf Pop Squash','Olaf Focus In','Olaf Shimmer Sweep','Olaf Gravity Drop','Olaf 3D Flip','Olaf Keyword Highlight','Olaf Wave Loop','Olaf Gradient Flow','Olaf Stretch Slide'];
function ser(v){ if(v===null||v===undefined) return null; if(typeof v==='number'||typeof v==='boolean'||typeof v==='string') return v; if(v instanceof Array){ var a=[]; for(var i=0;i<v.length;i++) a.push(ser(v[i])); return a;} try{ if(v.text!==undefined){ return {text:v.text,font:v.font,fontSize:v.fontSize,tracking:v.tracking,fillColor:ser(v.fillColor),justification:String(v.justification)}; } }catch(e){} return String(v); }
function dumpProp(p,depth){
  var o={name:p.name, match:p.matchName};
  if(p.propertyType===PropertyType.PROPERTY){
    if(!p.isModified && !p.canSetExpression) return null;
    try{ if(p.expressionEnabled) o.expr=p.expression; }catch(e){}
    try{ if(p.numKeys>0){ o.keys=[]; for(var k=1;k<=p.numKeys;k++){ var kk={t:p.keyTime(k), v:ser(p.keyValue(k))}; try{ kk.inI=String(p.keyInInterpolationType(k)); kk.outI=String(p.keyOutInterpolationType(k)); var ie=p.keyInTemporalEase(k), oe=p.keyOutTemporalEase(k); kk.inEase=[ie[0].speed,ie[0].influence]; kk.outEase=[oe[0].speed,oe[0].influence]; }catch(e){} o.keys.push(kk);} } }catch(e){}
    if(!p.isModified && !o.expr && !o.keys) return null;
    try{ if(p.propertyValueType!==PropertyValueType.NO_VALUE && p.propertyValueType!==PropertyValueType.CUSTOM_VALUE) o.value=ser(p.value); }catch(e){}
    return o;
  }
  o.children=[]; for(var i=1;i<=p.numProperties;i++){ var c=dumpProp(p.property(i),depth+1); if(c) o.children.push(c); }
  if(o.children.length===0 && depth>1) return null; return o;
}
var made=[];
for(var n=0;n<names.length;n++){
  var comp=app.project.items.addComp('ORIG_'+names[n],1920,1080,1,4,30);
  var bg=comp.layers.addSolid([0.04,0.04,0.05],'BG',1920,1080,1,4);
  var t=comp.layers.addText('Việt Mỏi Lưng'); var sp=t.property('Source Text'); var d=sp.value; d.font='SFUFuturaVML-Regular'; d.fontSize=160; d.fillColor=[1,1,1]; d.justification=ParagraphJustification.CENTER_JUSTIFY; sp.setValue(d);
  t.property('Transform').property('Position').setValue([960,540+40]);
  t.selected=true; comp.openInViewer();
  var ok=true, err=''; try{ t.applyPreset(new File(FFX+names[n]+'.ffx')); }catch(e){ ok=false; err=String(e); }
  var dump={preset:names[n], applied:ok, err:err, layer:{name:t.name, inPoint:t.inPoint, outPoint:t.outPoint, threeD:t.threeDLayer, motionBlur:t.motionBlur}, font:t.property('Source Text').value.font, text:dumpProp(t.property('ADBE Text Properties'),0), effects:dumpProp(t.property('ADBE Effect Parade'),0), transform:dumpProp(t.property('ADBE Transform Group'),0), compMB:comp.motionBlur};
  var f=new File(OUT+names[n]+'.json'); f.encoding='UTF-8'; f.open('w'); f.write(dump.toSource()); f.close();
  made.push({name:names[n], ok:ok, err:err, comp:comp.name, font:dump.font});
}
return made;
})();
