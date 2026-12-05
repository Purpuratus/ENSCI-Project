(function(){
var d=document.getElementById('bDry'),w=document.getElementById('bWet'),f=document.getElementById('fill'),r=document.getElementById('rain'),o=document.getElementById('over'),c=document.getElementById('cap');
function set(wet){
d.setAttribute('aria-pressed',!wet);w.setAttribute('aria-pressed',wet);
f.setAttribute('width',wet?'700':'120');r.setAttribute('opacity',wet?'1':'0');o.setAttribute('opacity',wet?'1':'0');
c.innerHTML=wet?'<b>Heavy rain:</b> Rain pours in from every street drain and roof. The pipe fills up and the plant can\u2019t treat it all. Extra water, mixed with untreated wastewater, flows out into the river. Every sink, washer, and shower you run adds to it.':'<b>Dry day:</b> Only a little wastewater flows in the pipe. The treatment plant cleans all of it before it goes into the water.';
}
d.onclick=function(){set(false)};w.onclick=function(){set(true)};set(false);
})();
