// Simulation mathematics
const ROOM = { width: 640, height: 400 };
const DOORS = [
  { x: ROOM.width, top: 170, bottom: 230 }, // right wall
  { x: 0,          top: 170, bottom: 230 }, // left wall
];
const RADIUS = 6;   // person radius, px
const SPEED = 80;   // speed, px per second

function createPeople(count) {
  const people = [];
  for (let i = 0; i < count; i++) {
    people.push({
      x: RADIUS + Math.random() * (ROOM.width * 1),
      y: RADIUS + Math.random() * (ROOM.height - 2 * RADIUS),
    });
  }
  return people;
}

function nearestDoor(p) {
  let best = DOORS[0];
  for (const door of DOORS) {
    const d = Math.hypot(door.x - p.x, (door.top + door.bottom) / 2 - p.y);
    const bestD = Math.hypot(best.x - p.x, (best.top + best.bottom) / 2 - p.y);
    if (d < bestD) best = door;
  }
  return best;
}

// Is there a doorway on wall wallX at height y?
function isInDoor(wallX, y) {
  return DOORS.some((door) => door.x === wallX && y > door.top && y < door.bottom);
}

function step(people, dt) {
  // 1. Move toward the nearest door
  for (const p of people) {
    const door = nearestDoor(p);
    const targetX = door.x === 0 ? -20 : ROOM.width + 20;
    const targetY = Math.min(Math.max(p.y, door.top + RADIUS), door.bottom - RADIUS);
    const dx = targetX - p.x;
    const dy = targetY - p.y;
    const length = Math.hypot(dx, dy);
    p.x += (dx / length) * SPEED * dt;
    p.y += (dy / length) * SPEED * dt;
  }

  // 2. Separation and walls
  for (let k = 0; k < 4; k++){
    for (let i = 0; i < people.length; i++) {
      for (let j = i + 1; j < people.length; j++){
        const p = people[i];
        const f = people[j];

        const dx = f.x - p.x;              // from p to f
        const dy = f.y - p.y;
        const gap = Math.hypot(dx, dy);
        const overlap = 2 * RADIUS - gap;

        if (overlap > 0 && gap > 0) {
          const nx = dx / gap;
          const ny = dy / gap;
          p.x -= nx * overlap / 2;         // move p back
          p.y -= ny * overlap / 2;
          f.x += nx * overlap / 2;         // move f forward
          f.y += ny * overlap / 2;
        }
      }
    }
    // Walls: passage is possible only through a door
    for (const p of people) {
      p.y = Math.min(Math.max(p.y, RADIUS), ROOM.height - RADIUS);
      if (!isInDoor(0, p.y)) p.x = Math.max(p.x, RADIUS);
      if (!isInDoor(ROOM.width, p.y)) p.x = Math.min(p.x, ROOM.width - RADIUS);
    }
  }
  // Keep only people who are still in the room
  return people.filter((p) => p.x > 0 && p.x < ROOM.width);
}