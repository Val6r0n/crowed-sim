// Рисование и запуск.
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

  ctx.fillStyle = '#2e9e6b'; // дверь
  ctx.fillRect(ROOM.width - 6, DOOR.top, 6, DOOR.bottom - DOOR.top);

  ctx.fillStyle = '#d9542b'; // люди
  for (const p of people) {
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
  statusText.textContent = `Осталось: ${people.length}. Время: ${time.toFixed(1)} с`;
  requestAnimationFrame(loop);
}

document.getElementById('restart').addEventListener('click', restart);
restart();
requestAnimationFrame(loop);
