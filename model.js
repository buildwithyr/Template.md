export const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
export const AIR_DURATION = 1.65;

// World coordinates are metres. Rendering and input stay independent of the run.
export class SnowGame {
  constructor(random = Math.random) {
    this.random = random;
    this.reset();
    this.state = 'ready';
  }

  reset() {
    this.state = 'running';
    this.x = 0;
    this.velocity = 0;
    this.distance = 0;
    this.speed = 23;
    this.points = 0;
    this.tricks = 0;
    this.combo = 0;
    this.airTime = -1;
    this.rotation = 0;
    this.trickTarget = 0;
    this.trickStart = 0;
    this.trickFrom = 0;
    this.trickDuration = 0;
    this.objects = [];
    this.events = [];
    this.nextSection = 55;
    this.section = 0;
    this.populate();
  }

  get airborne() { return this.airTime >= 0; }
  get height() { return this.airborne ? Math.sin(Math.PI * this.airTime / AIR_DURATION) : 0; }
  get score() { return Math.floor(this.distance) + this.points; }

  populate() {
    while (this.nextSection < this.distance + 270) {
      const z = this.nextSection;
      const lane = this.section === 0 ? 0 : (Math.floor(this.random() * 3) - 1) * 2.8;
      if (this.section % 2 === 0) {
        this.objects.push({ type: 'ramp', x: lane, z, width: 1.55 });
        for (let i = 1; i <= 5; i++) this.objects.push({ type: 'coin', x: lane, z: z + i * 5, width: .55 });
      } else {
        const blockedLane = this.section === 1 ? 2.8 : (Math.floor(this.random() * 3) - 1) * 2.8;
        const safeLane = blockedLane === lane ? (lane === 0 ? -2.8 : 0) : lane;
        this.objects.push({ type: this.section % 3 ? 'tree' : 'rock', x: blockedLane, z, width: .7 });
        for (let i = 0; i < 4; i++) this.objects.push({ type: 'coin', x: safeLane, z: z + i * 5, width: .55 });
      }
      for (let i = 0; i < 4; i++) {
        for (const side of [-1, 1]) {
          this.objects.push({ type: 'tree', x: side * (6.4 + this.random() * 6), z: z + i * 12, width: .8, scenery: true, size: .8 + this.random() * .6 });
        }
      }
      this.nextSection += 46;
      this.section++;
    }
  }

  jump() {
    if (this.airborne || this.state !== 'running') return false;
    this.airTime = 0;
    this.rotation = 0;
    this.trickTarget = 0;
    this.events.push({ type: 'jump' });
    return true;
  }

  spin(degrees) {
    if (this.state !== 'running' || !this.airborne || AIR_DURATION - this.airTime < .18) return false;
    if (![180, 360].includes(Math.abs(degrees)) || Math.abs(degrees) <= Math.abs(this.trickTarget)) return false;
    // A longer swipe can upgrade the same trick from 180 to 360.
    this.trickFrom = this.rotation;
    this.trickStart = this.airTime;
    this.trickDuration = Math.min(.58, AIR_DURATION - this.airTime - .04);
    this.trickTarget = degrees;
    this.events.push({ type: 'spin', degrees });
    return true;
  }

  pause() { if (this.state === 'running') this.state = 'paused'; }
  resume() { if (this.state === 'paused') this.state = 'running'; }

  update(dt, steering = 0) {
    if (this.state !== 'running') return;
    dt = clamp(dt, 0, .05);
    const previousDistance = this.distance;
    const previousX = this.x;
    this.speed = Math.min(37, 23 + this.distance / 220);
    this.velocity += (clamp(steering, -1, 1) * 6.5 - this.velocity) * (1 - Math.exp(-dt * 9));
    this.x = clamp(this.x + this.velocity * dt, -5.15, 5.15);
    this.distance += this.speed * dt;

    if (this.airborne) {
      this.airTime += dt;
      if (this.trickTarget) {
        const progress = clamp((this.airTime - this.trickStart) / this.trickDuration, 0, 1);
        const eased = 1 - (1 - progress) ** 3;
        this.rotation = this.trickFrom + (this.trickTarget - this.trickFrom) * eased;
      }
      if (this.airTime >= AIR_DURATION) {
        if (this.trickTarget) {
          this.combo = Math.min(3, this.combo + 1);
          const points = (Math.abs(this.trickTarget) === 360 ? 600 : 250) * this.combo;
          this.points += points;
          this.tricks++;
          this.events.push({ type: 'land', degrees: this.trickTarget, points, combo: this.combo });
        } else {
          this.events.push({ type: 'land', degrees: 0, points: 0, combo: 0 });
          this.combo = 0;
        }
        this.airTime = -1;
        this.rotation = 0;
      }
    }

    for (const object of this.objects) {
      if (object.passed || object.scenery || object.z < previousDistance || object.z > this.distance) continue;
      object.passed = true;
      const t = (object.z - previousDistance) / (this.distance - previousDistance || 1);
      const crossingX = previousX + (this.x - previousX) * t;
      if (Math.abs(object.x - crossingX) > object.width + .28) continue;
      if (object.type === 'ramp') {
        this.jump();
      } else if (object.type === 'coin') {
        object.collected = true;
        this.points += 25;
        this.events.push({ type: 'coin' });
      } else if (this.height < .28) {
        this.state = 'over';
        this.events.push({ type: 'crash' });
        break;
      }
    }
    this.objects = this.objects.filter(object => object.z > this.distance - 25);
    this.populate();
  }
}

export function swipeDegrees(dx, dy, screenWidth) {
  if (Math.abs(dx) < 24 || Math.abs(dx) < Math.abs(dy) * 1.25) return 0;
  return Math.sign(dx) * (Math.abs(dx) >= Math.min(100, screenWidth * .24) ? 360 : 180);
}
