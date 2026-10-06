import { clamp } from './model.js';

const palette = { ink: '#204b40', tree: '#477966', treeLight: '#689883', treeDark: '#315e50', snow: '#f9fcf5', orange: '#f36b42' };

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.trail = [];
    this.particles = [];
    this.time = 0;
    this.resize();
  }

  resize() {
    this.w = this.canvas.clientWidth;
    this.h = this.canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(this.w * dpr);
    this.canvas.height = Math.round(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.unit = Math.min(this.w * .082, 82);
    this.spriteScale = clamp(this.w / 470, .7, 1.25);
    this.horizon = this.h * .25;
    this.riderY = this.h * .76;
  }

  polygon(points, fill, stroke) {
    const c = this.ctx;
    c.beginPath();
    points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.stroke(); }
  }

  ellipse(x, y, rx, ry, fill) {
    const c = this.ctx;
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fillStyle = fill; c.fill();
  }

  background(ready) {
    const c = this.ctx, w = this.w, h = this.h;
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#e1eee8'); sky.addColorStop(.48, '#eef5ed'); sky.addColorStop(1, '#f9fbf1');
    c.fillStyle = sky; c.fillRect(0, 0, w, h);
    const mobile = w < 650;
    const mx = ready ? (mobile ? w * .86 : w * .76) : w * .55;
    const my = ready ? (mobile ? h * .46 : h * .23) : h * .12;
    const mw = ready ? (mobile ? w * .94 : w * .55) : w * 1.1;
    const mh = ready ? h * .39 : h * .27;
    this.ellipse(mx - mw * .1, my - 26, 32, 32, '#fffaf0b0');
    // Distant ridge, shaded faces and snowy summit caps.
    this.polygon([[mx-mw*.65,my+mh*.9],[mx-mw*.49,my+mh*.26],[mx-mw*.37,my+mh*.48],[mx-mw*.17,my-mh*.06],[mx+mw*.07,my+mh*.5],[mx+mw*.27,my+mh*.13],[mx+mw*.64,my+mh*.93]], '#c3d9d0');
    this.polygon([[mx-mw*.47,my+mh*.38],[mx-mw*.37,my+mh*.48],[mx-mw*.17,my-mh*.06],[mx-mw*.02,my+mh*.64],[mx-mw*.18,my+mh*.48],[mx-mw*.3,my+mh*.83]], '#e1ece2');
    this.polygon([[mx-mw*.27,my+mh*.21],[mx-mw*.17,my-mh*.06],[mx-mw*.03,my+mh*.27],[mx-mw*.12,my+mh*.21],[mx-mw*.17,my+mh*.12],[mx-mw*.22,my+mh*.24]], '#fbfcf4');
    this.polygon([[mx-mw*.19,my+mh],[mx+mw*.13,my+mh*.13],[mx+mw*.26,my+mh*.36],[mx+mw*.34,my+mh*.27],[mx+mw*.71,my+mh]], '#adcdbf');
    this.polygon([[mx+mw*.13,my+mh*.13],[mx+mw*.26,my+mh*.36],[mx+mw*.34,my+mh*.27],[mx+mw*.54,my+mh*.82],[mx+mw*.3,my+mh*.68],[mx+mw*.25,my+mh*.52],[mx+mw*.21,my+mh*.67]], '#d2e3d7');
    this.polygon([[mx+mw*.02,my+mh*.41],[mx+mw*.13,my+mh*.13],[mx+mw*.25,my+mh*.35],[mx+mw*.17,my+mh*.3],[mx+mw*.12,my+mh*.33],[mx+mw*.1,my+mh*.29]], '#f8fbf1');
    c.beginPath(); c.moveTo(0, my+mh*.82);
    c.bezierCurveTo(w*.27,my+mh*.61,w*.44,my+mh*1.01,w,my+mh*.67);
    c.lineTo(w,h);c.lineTo(0,h);c.closePath();c.fillStyle='#e0ede2';c.fill();
    c.beginPath();c.moveTo(0,ready ? h*.60 : h*.37);
    c.bezierCurveTo(w*.28,ready ? h*.5 : h*.29,w*.70,ready ? h*.56 : h*.34,w,ready ? h*.82 : h*.43);
    c.lineTo(w,h);c.lineTo(0,h);c.closePath();c.fillStyle='#f6faf1';c.fill();
    c.beginPath(); c.moveTo(w,ready ? h*.58 : h*.32);
    c.bezierCurveTo(w*.71,ready ? h*.54 : h*.31,w*.68,h*.83,w*.20,h);
    c.lineTo(w,h);c.closePath();c.fillStyle='#e8f1e5';c.fill();
    // Snow contours, kept intentionally faint behind the controls.
    c.strokeStyle='#adc9b629'; c.lineWidth=1;
    for (let i=0;i<4;i++) {
      c.beginPath();c.moveTo(w*(.8+i*.09),h*.55);
      c.bezierCurveTo(w*(.53+i*.11),h*.71,w*(.97+i*.1),h*.77,w*(.5+i*.19),h*1.07);c.stroke();
    }
    if (ready && !mobile) {
      c.fillStyle='#648879';c.font='8px monospace';c.letterSpacing='1px';
      c.fillText('NORDHANG',mx+mw*.13,my-24);c.fillText('2 840 M',mx+mw*.13,my-10);c.letterSpacing='0px';
    }
  }

  tree(x, y, scale, variation=0) {
    const c=this.ctx;
    c.save();c.translate(x,y);c.scale(scale,scale);
    c.save();c.rotate(-.22);this.ellipse(22,3,43,7,'#517b5e12');c.restore();
    c.fillStyle='#718475';c.fillRect(-3,-28,6,29);
    const tone=variation ? palette.treeLight : palette.tree;
    this.polygon([[-28,-22],[0,-76],[28,-22]],palette.treeDark);
    this.polygon([[-25,-40],[0,-89],[25,-40]],tone);
    this.polygon([[-20,-58],[0,-104],[20,-58]],tone);
    this.polygon([[-12,-80],[0,-111],[13,-80]],palette.treeLight);
    this.polygon([[-20,-58],[-3,-92],[0,-79],[11,-58],[0,-64],[-6,-61]],'#dcebdc');
    this.polygon([[-25,-40],[-20,-50],[-6,-45],[1,-49],[18,-40],[0,-43],[-7,-38]],'#dcebdc');
    this.polygon([[-12,-80],[0,-111],[7,-93],[0,-96],[-2,-87]],'#f4f8eb');
    c.restore();
  }

  rider(x,y,scale,lean=0,spin=0,crashed=false) {
    const c=this.ctx;
    c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(spin*Math.PI/180 + (crashed ? 1.25 : lean*.14));
    // Board, boots, bent knees, jacket, mittens and helmet.
    c.save();c.rotate(-.19+lean*.22);c.fillStyle=palette.ink;c.beginPath();c.roundRect(-29,-4,58,10,5);c.fill();
    c.fillStyle=palette.orange;c.beginPath();c.roundRect(-27,-4,13,10,5);c.fill();c.fillStyle='#b5d7c0';c.fillRect(17,-4,3,10);c.restore();
    c.lineCap='round';c.lineJoin='round';c.strokeStyle='#234d44';c.lineWidth=9;
    c.beginPath();c.moveTo(-13,-6);c.lineTo(-8,-18);c.lineTo(0,-22);c.lineTo(7,-11);c.lineTo(16,-4);c.stroke();
    c.strokeStyle='#355f50';c.lineWidth=5;c.beginPath();c.moveTo(-14,-5);c.lineTo(-7,-3);c.moveTo(12,-3);c.lineTo(18,-2);c.stroke();
    c.save();c.translate(lean*5,0);c.rotate(lean*.15);
    c.strokeStyle=palette.orange;c.lineWidth=9;c.beginPath();c.moveTo(-6,-34);c.lineTo(-15,-28);c.lineTo(-23,-32);c.moveTo(4,-34);c.lineTo(13,-30);c.lineTo(23,-37);c.stroke();
    c.fillStyle=palette.orange;c.beginPath();c.roundRect(-10,-43,21,25,7);c.fill();
    c.strokeStyle='#f7ac69';c.lineWidth=2;c.beginPath();c.moveTo(1,-39);c.lineTo(3,-24);c.stroke();
    this.ellipse(-23,-32,3,3,palette.ink);this.ellipse(23,-37,3,3,palette.ink);
    this.ellipse(0,-47,10,10,'#234d44');
    c.fillStyle='#efbd70';c.beginPath();c.arc(0,-49,10,Math.PI,Math.PI*2);c.lineTo(10,-47);c.lineTo(-10,-47);c.fill();
    c.fillStyle='#f6edcc';c.beginPath();c.roundRect(-8,-48,17,5,2);c.fill();c.fillStyle='#86aaa2';c.fillRect(-6,-47,10,3);
    c.restore();c.restore();
  }

  project(x,z,game) {
    const depth=z-game.distance;
    const scale=28/(28+Math.max(-18,depth));
    return {x:this.w*.5+(x-game.x*.24)*this.unit*scale,y:this.horizon+(this.riderY-this.horizon)*scale,scale};
  }

  object(object, game) {
    if(object.collected) return;
    const c=this.ctx,p=this.project(object.x,object.z,game);
    if(p.y>this.h+150 || p.x < -180 || p.x>this.w+180)return;
    const scale=p.scale*this.spriteScale;
    if(object.type==='tree'){this.tree(p.x,p.y,scale*(object.size||1),object.scenery);return;}
    c.save();c.translate(p.x,p.y);c.scale(scale,scale);
    if(object.type==='rock'){
      this.ellipse(11,1,35,8,'#53735b16');
      this.polygon([[-25,0],[-24,-14],[-11,-29],[10,-33],[24,-18],[29,0]],'#9bb5a6');
      this.polygon([[-24,-14],[-11,-29],[10,-33],[19,-23],[2,-22],[-6,-14]],'#f9fcf5');
      this.polygon([[2,-22],[19,-23],[24,-18],[29,0],[10,-3]],'#829f91');
    } else if(object.type==='ramp'){
      const half=object.width*this.unit/this.spriteScale;
      this.ellipse(7,4,half+5,8,'#466a5b14');
      this.polygon([[-half,0],[half,0],[half,-15],[-half,-15]],'#c5dcd0');
      this.polygon([[-half,-15],[half,-15],[half*.68,-41],[-half*.68,-41]],'#fdfdf5');
      c.strokeStyle=palette.orange;c.lineWidth=3;c.beginPath();c.moveTo(-half,-15);c.lineTo(half,-15);c.stroke();
      c.strokeStyle=palette.orange;c.lineWidth=2;
      for(let i=0;i<2;i++){c.beginPath();c.moveTo(-7,-23-i*8);c.lineTo(0,-28-i*8);c.lineTo(7,-23-i*8);c.stroke();}
      for(const side of [-1,1]) {c.fillStyle=palette.ink;c.fillRect(side*(half+7),-31,2,31);this.polygon([[side*(half+7),-31],[side*(half+7)+14,-27],[side*(half+7),-23]],palette.orange);}
    } else if(object.type==='coin'){
      this.ellipse(0,0,11,3,'#71856a16');
      c.translate(0,-19-Math.sin(this.time*3+object.z)*3);
      this.ellipse(0,0,9,11,'#f5c477');this.ellipse(0,0,6,8,'#ffdfa0');
      c.strokeStyle='#d79243';c.lineWidth=1.5;c.beginPath();c.moveTo(0,-4);c.lineTo(-2,1);c.lineTo(2,1);c.lineTo(0,5);c.stroke();
    }
    c.restore();
  }

  burst(game,amount=14) {
    const p=this.project(game.x,game.distance,game);
    for(let i=0;i<amount;i++)this.particles.push({x:p.x,y:p.y-4,vx:(Math.random()-.5)*170,vy:-25-Math.random()*100,life:.5+Math.random()*.3,max:.8});
  }

  draw(game,dt,ready) {
    this.time+=dt;
    this.background(ready);
    const c=this.ctx,w=this.w,h=this.h;
    if(ready){
      const mobile=w<650;
      const trees=mobile ? [[.95,.58,.34],[.68,.55,.2],[.93,.85,.65],[.52,.88,.29],[1.01,.98,.85],[.6,.66,.25]] : [[.83,.46,.35],[.96,.51,.43],[.7,.52,.3],[.93,.83,1],[.63,.78,.55],[1.0,.99,1.5],[.59,.89,.38],[.78,.95,.48]];
      for(const [x,y,s]of trees)this.tree(w*x,h*y,s*this.spriteScale,1);
      const rx=w*(mobile?.77:.78)+Math.sin(this.time*.75)*9,ry=h*(mobile?(h<620?.82:.75):.7);
      c.strokeStyle='#9dbbb960';c.lineWidth=1.3;
      for(const offset of [-4,4]){c.beginPath();c.moveTo(w*.76+offset,h*(mobile?.56:.44));c.bezierCurveTo(w*.57,h*.56,w*.93,h*.61,rx+offset,ry+2);c.stroke();}
      this.ellipse(rx+8,ry+4,27*this.spriteScale,6*this.spriteScale,'#547c5b17');
      this.rider(rx,ry,this.spriteScale*(mobile?.88:1.13),Math.sin(this.time*.75)*.5);
      this.snow(dt,ready);return;
    }
    // A broad, open run; edge markers establish depth without creating a road.
    for(const side of [-1,1]){
      c.strokeStyle='#bbd3bf55';c.lineWidth=1;c.beginPath();
      for(let z=230;z>=-15;z-=5){const p=this.project(side*5.8,game.distance+z,game);if(z===230)c.moveTo(p.x,p.y);else c.lineTo(p.x,p.y);}c.stroke();
    }
    if(game.state==='running'&&!game.airborne){
      this.trail.push({x:game.x,z:game.distance});
      if(Math.abs(game.velocity)>1.6&&Math.random()<.45)this.burst(game,1);
    }
    this.trail=this.trail.filter(p=>p.z>game.distance-45).slice(-160);
    c.strokeStyle='#abc9bc80';c.lineWidth=2;c.beginPath();
    let last=null;
    for(const point of this.trail){const p=this.project(point.x,point.z,game);if(!last||point.z-last>2)c.moveTo(p.x,p.y);else c.lineTo(p.x,p.y);last=point.z;}c.stroke();
    const drawRider=()=>{
      const p=this.project(game.x,game.distance,game);
      const height=game.height*95*this.spriteScale;
      this.ellipse(p.x+height*.19,p.y+3,(26-game.height*8)*this.spriteScale,6*this.spriteScale,`rgba(52,88,65,${.13-game.height*.05})`);
      this.rider(p.x,p.y-height,this.spriteScale,game.velocity/6.5,game.rotation,game.state==='over');
    };
    const objects=game.objects.slice().sort((a,b)=>b.z-a.z);
    let drawn=false;
    for(const object of objects){if(!drawn&&object.z<game.distance){drawRider();drawn=true;}this.object(object,game);}
    if(!drawn)drawRider();
    for(const particle of this.particles){
      if(game.state==='running'){particle.life-=dt;particle.x+=particle.vx*dt;particle.y+=particle.vy*dt;particle.vy+=180*dt;}
      this.ellipse(particle.x,particle.y,2,2,`rgba(255,255,255,${Math.max(0,particle.life/particle.max)})`);
    }
    this.particles=this.particles.filter(p=>p.life>0);
    this.snow(dt,ready);
  }

  snow(dt,ready) {
    const c=this.ctx;
    c.fillStyle='#ffffff95';
    for(let i=0;i<30;i++){
      const x=((i*137.3 + Math.sin(this.time*.3+i)*14) % this.w + this.w)%this.w;
      const y=(i*91.7+this.time*(ready?6:13))%this.h;
      c.beginPath();c.arc(x,y,i%3===0?1.8:1,0,Math.PI*2);c.fill();
    }
  }
}
