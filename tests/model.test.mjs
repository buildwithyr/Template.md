import test from 'node:test';
import assert from 'node:assert/strict';
import { SnowGame, AIR_DURATION, swipeDegrees } from '../model.js';

function run() { const game = new SnowGame(() => .5); game.reset(); return game; }
function advance(game, seconds, direction = 0) { for (let i = 0; i < Math.round(seconds * 60); i++) game.update(1 / 60, direction); }
function emptyRun() { const game = run(); game.objects = []; game.nextSection = Infinity; return game; }

test('start, both steering directions and piste boundaries', () => {
  const game = emptyRun();
  advance(game, 1, -1); assert.ok(game.x < -4);
  advance(game, 3, 1); assert.equal(game.x, 5.15);
  advance(game, 4, -1); assert.equal(game.x, -5.15);
  assert.ok(game.distance > 180);
});

test('first centre ramp launches automatically and a 180 scores only on landing', () => {
  const game = run();
  while (game.distance < 55) game.update(1 / 60);
  assert.equal(game.airborne, true);
  assert.equal(game.spin(180), true);
  assert.equal(game.tricks, 0);
  advance(game, AIR_DURATION + .1);
  assert.equal(game.airborne, false);
  assert.equal(game.tricks, 1);
  assert.equal(game.events.filter(event => event.type === 'land' && event.points === 250).length, 1);
  const previousTricks = game.tricks;
  advance(game, .3);
  assert.equal(game.tricks, previousTricks);
});

test('a longer swipe upgrades 180 to 360, rather than scoring two tricks', () => {
  const game = emptyRun();
  game.jump(); game.spin(-180); advance(game, .15);
  assert.equal(game.spin(-360), true);
  assert.equal(game.spin(-180), false);
  advance(game, .7); assert.equal(game.rotation, -360);
  advance(game, 1); assert.equal(game.points, 600); assert.equal(game.tricks, 1);
});

test('trick combos cap at three and reset after a plain jump', () => {
  const game = emptyRun();
  for (let i=0;i<4;i++) { game.jump();game.spin(180);advance(game,1.7); }
  assert.equal(game.combo, 3);assert.equal(game.points,250*(1+2+3+3));
  game.jump();advance(game,1.7);assert.equal(game.combo,0);
});

test('grounded and too-late swipes cannot create a trick', () => {
  const game=emptyRun();assert.equal(game.spin(180),false);
  game.jump();assert.equal(game.spin(90),false);advance(game,1.5);
  assert.equal(game.spin(360),false);advance(game,.3);assert.equal(game.tricks,0);
});

test('collisions stop a run, while a jump clears the same obstacle', () => {
  for (const airborne of [false,true]) {
    const game=emptyRun();
    game.objects=[{type:'rock',x:0,z:10,width:.7}];
    if(airborne)game.jump();
    advance(game,.6);
    assert.equal(game.state,airborne?'running':'over');
    if(!airborne){const distance=game.distance;advance(game,1);assert.equal(game.distance,distance);}
  }
});

test('coin collection uses the rider lane and never counts twice', () => {
  const game=emptyRun();
  game.objects=[{type:'coin',x:0,z:3,width:.55},{type:'coin',x:3,z:4,width:.55}];
  advance(game,1);assert.equal(game.points,25);
  advance(game,1);assert.equal(game.points,25);
});

test('pause freezes distance and airborne rotation; resume and reset work', () => {
  const game=emptyRun();game.jump();game.spin(360);advance(game,.2);game.pause();
  const snapshot=[game.distance,game.rotation,game.x,game.airTime];
  advance(game,5,1);assert.deepEqual([game.distance,game.rotation,game.x,game.airTime],snapshot);
  game.resume();advance(game,.2);assert.ok(game.distance>snapshot[0]);
  game.reset();assert.equal(game.distance,0);assert.equal(game.tricks,0);assert.equal(game.airborne,false);assert.equal(game.state,'running');
});

test('horizontal gestures distinguish taps, vertical swipes, 180 and 360 on iPhone', () => {
  assert.equal(swipeDegrees(10,0,390),0);
  assert.equal(swipeDegrees(45,80,390),0);
  assert.equal(swipeDegrees(45,5,390),180);
  assert.equal(swipeDegrees(-45,5,390),-180);
  assert.equal(swipeDegrees(110,8,390),360);
  assert.equal(swipeDegrees(-90,8,320),-360);
});

test('a long frame cannot tunnel through a nearby obstacle', () => {
  const game=emptyRun();game.objects=[{type:'tree',x:0,z:.5,width:.7}];
  game.update(5);assert.equal(game.state,'over');assert.ok(game.distance<2);
});
