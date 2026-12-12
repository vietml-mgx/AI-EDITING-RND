// Thư viện helper ExtendScript: C(name), keys(prop,[[t,v,easeIn,easeOut]]), grp/rect/ell/pth/fil/strk, rmLayer
// Dùng qua Surehand MCP (aeRunScript): nối file thư viện ae-lib.jsx phía trước rồi chạy.
// Không kèm project .aep, asset Envato hay ảnh của chủ dự án.

function ez(p,k,inI,outI){var t=p.propertyValueType;var n=(t==PropertyValueType.ThreeD)?3:(t==PropertyValueType.TwoD?2:1);var A=[],B=[];for(var i=0;i<n;i++){A.push(new KeyframeEase(0,inI));B.push(new KeyframeEase(0,outI));}p.setTemporalEaseAtKey(k,A,B);}
function keys(p,arr){ while(p.numKeys>0)p.removeKey(1); for(var i=0;i<arr.length;i++){p.setValueAtTime(arr[i][0],arr[i][1]);} for(var i=0;i<arr.length;i++){ ez(p,i+1,arr[i][2]||60,arr[i][3]||60); } }
function C(n){for(var i=1;i<=app.project.numItems;i++){var it=app.project.item(i); if(it instanceof CompItem && it.name==n) return it;} return null;}
function grp(L,name){var g=L.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group"); g.name=name; return g;}
function ell(g,size){var e=g.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse"); e.property("ADBE Vector Ellipse Size").setValue(size); return e;}
function rect(g,size,round){var e=g.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Rect"); e.property("ADBE Vector Rect Size").setValue(size); if(round)e.property("ADBE Vector Rect Roundness").setValue(round); return e;}
function pth(g,verts,closed){var e=g.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group"); var s=new Shape(); s.vertices=verts; s.closed=!!closed; e.property("ADBE Vector Shape").setValue(s); return e;}
function fil(g,c,op){var f=g.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill"); f.property("ADBE Vector Fill Color").setValue([c[0],c[1],c[2],1]); if(op!=null)f.property("ADBE Vector Fill Opacity").setValue(op); return f;}
function strk(g,c,w,op){var f=g.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke"); f.property("ADBE Vector Stroke Color").setValue([c[0],c[1],c[2],1]); f.property("ADBE Vector Stroke Width").setValue(w); f.property("ADBE Vector Stroke Line Cap").setValue(2); f.property("ADBE Vector Stroke Line Join").setValue(2); if(op!=null)f.property("ADBE Vector Stroke Opacity").setValue(op); return f;}
function rmLayer(c,n){ for(var k=c.numLayers;k>=1;k--){ if(c.layer(k).name==n) c.layer(k).remove(); } }

