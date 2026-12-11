// rebuild-from-spec.jsx — BƯỚC 3 "dựng lại từ project trống": đọc rebuild-spec.json, tạo comp REBUILD_<tên> với text layer, effect điều khiển, animator + Expression Selector — KHÔNG dùng file .ffx.
// Đổi chữ / font / cỡ ở dòng addText và d.font / d.fontSize. Spec mẫu: ../data/olaf-rebuild-spec.json.
(function(){

var f=new File('C:/Users/V2-M4/Shared/ae-rebuild/rebuild-spec.json'); f.encoding='UTF-8'; f.open('r'); var specs=eval('('+f.read()+')'); f.close();
var log=[];
function apply(group, list, path){
  for(var i=0;i<list.length;i++){ var c=list[i]; var p=null;
    try{ p=group.property(c.m); }catch(e){}
    if(!p){ log.push('missing '+path+'/'+c.m); continue; }
    if(c.c){ apply(p,c.c,path+'/'+c.n); continue; }
    try{ if(c.v!==undefined && p.propertyValueType!==PropertyValueType.NO_VALUE) p.setValue(c.v); }catch(e){ log.push('val '+path+'/'+c.n+': '+e); }
    try{ if(c.e) p.expression=c.e; }catch(e){ log.push('expr '+path+'/'+c.n+': '+e); }
  }
}
var made=[];
for(var s=0;s<specs.length;s++){
  var sp=specs[s];
  var comp=app.project.items.addComp('REBUILD_'+sp.name.replace('Olaf ',''),1920,1080,1,4,30);
  comp.layers.addSolid([0.04,0.04,0.05],'BG',1920,1080,1,4);
  var t=comp.layers.addText('Việt Mỏi Lưng'); t.name='Việt Mỏi Lưng';
  var st=t.property('Source Text'); var d=st.value; d.font='SFUFuturaVML-Regular'; d.fontSize=160; d.fillColor=[1,1,1]; d.justification=ParagraphJustification.CENTER_JUSTIFY; d.tracking=sp.tracking; st.setValue(d);
  t.property('Transform').property('Position').setValue([960,580]);
  if(sp.threeD) t.threeDLayer=true;
  var fx=t.property('ADBE Effect Parade');
  for(var e=0;e<sp.fx.length;e++){ var ef=fx.addProperty(sp.fx[e].m); ef.name=sp.fx[e].name; }
  var tp=t.property('ADBE Text Properties');
  apply(tp.property('ADBE Text More Options'), sp.more, 'more');
  var A=tp.property('ADBE Text Animators');
  for(var a=0;a<sp.anims.length;a++){ var an=sp.anims[a]; var anim=A.addProperty('ADBE Text Animator'); anim.name=an.name;
    var props=anim.property('ADBE Text Animator Properties');
    for(var k=0;k<an.props.length;k++){ try{ props.addProperty(an.props[k].m); }catch(e){ log.push('addprop '+an.name+'/'+an.props[k].m+': '+e); } }
    var sel=anim.property('ADBE Text Selectors').addProperty('ADBE Text Expressible Selector');
    apply(sel, an.sel, an.name+'/sel'); apply(props, an.props, an.name+'/props');
  }
  for(var e2=0;e2<sp.fx.length;e2++){ apply(fx.property(e2+1), sp.fx[e2].c, 'fx/'+sp.fx[e2].name); }
  made.push(comp.name);
}
return {made:made, issues:log};
})();
