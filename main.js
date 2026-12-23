// Drawing and startup.
const canvas = document.getElementById('room');
const ctx = canvas.getContext('2d');
const statusText = document.getElementById('status');

let people, time, last;

function restart() {
  people = createPeople(1000);
  time = 0;
  last = null;
}

function draw() {
  ctx.clearRect(0, 0, ROOM.width, ROOM.height);
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#17302b';
  ctx.strokeRect(0, 0, ROOM.width, ROOM.height);

  ctx.fillStyle = '#2e9e6b'; // doors
  for (const door of DOORS) {
    const x = door.x === 0 ? 0 : door.x - 6;
    ctx.fillRect(x, door.top, 6, door.bottom - door.top);
  }

  for (const p of people) {
    const door = nearestDoor(p);
    if (door.x === 0){
      ctx.fillStyle = '#2f6fd0';
    }else{
      ctx.fillStyle = '#d9542b';
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, RADIUS, 0, Math.PI * 2);
    ctx.fill();
  }
}

function loop(now) {
  const dt = last === null ? 0 : Math.min((now - last) / 1000, 0.05);
  last = now;

  if (people.length > 0) {
    time += dt;
    people = step(people, dt);
  }

  draw();
  statusText.textContent = `Remaining: ${people.length}. Time: ${time.toFixed(1)} s`;
  requestAnimationFrame(loop);
}

document.getElementById('restart').addEventListener('click', restart);
restart();
requestAnimationFrame(loop);
