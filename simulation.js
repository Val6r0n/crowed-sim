// Здесь только математика, без рисования.
const ROOM = { width: 640, height: 400 };
const DOOR = { top: 170, bottom: 230 }; // проём в правой стене
const RADIUS = 6;   // размер человека, px
const SPEED = 80;   // скорость, px в секунду

function createPeople(count) {
  const people = [];
  for (let i = 0; i < count; i++) {
    people.push({
      x: RADIUS + Math.random() * (ROOM.width * 0.7),
      y: RADIUS + Math.random() * (ROOM.height - 2 * RADIUS),
    });
  }
  return people;
}

function step(people, dt) {
  for (const p of people) {
    // 1. Вектор от человека к двери
    const targetX = ROOM.width + 20;
    const targetY = Math.min(Math.max(p.y, DOOR.top + RADIUS), DOOR.bottom - RADIUS);
    const dx = targetX - p.x;
    const dy = targetY - p.y;

    // 2. Нормализация: длина вектора становится равна 1
    const length = Math.hypot(dx, dy);

    // 3. Новая позиция = старая + направление * скорость * время
    p.x += (dx / length) * SPEED * dt;
    p.y += (dy / length) * SPEED * dt;

    // Стена: пройти можно только через дверь
    const inDoor = p.y > DOOR.top && p.y < DOOR.bottom;
    if (!inDoor) p.x = Math.min(p.x, ROOM.width - RADIUS);
  }

  // ЗАДАНИЕ: здесь не давать людям проходить друг сквозь друга
  for (let k = 0; k < 8; k++){
    for (let i = 0; i < people.length; i++) {
      for (let j = i + 1; j < people.length; j++){
        const p = people[i];
        const f = people[j];

        const dx = f.x - p.x;              // от p к f
        const dy = f.y - p.y;
        const gap = Math.hypot(dx, dy);
        const overlap = 2 * RADIUS - gap;

        if (overlap > 0 && gap > 0) {
          const nx = dx / gap;
          const ny = dy / gap;
          p.x -= nx * overlap / 2;         // p назад
          p.y -= ny * overlap / 2;
          f.x += nx * overlap / 2;         // f вперёд
          f.y += ny * overlap / 2;
        }
      }
    }
    for (const p of people) {
      p.x = Math.max(p.x, RADIUS);
      p.y = Math.min(Math.max(p.y, RADIUS), ROOM.height - RADIUS);
      const inDoor = p.y > DOOR.top && p.y < DOOR.bottom;
      if (!inDoor) p.x = Math.min(p.x, ROOM.width - RADIUS);
    }
  }
  // Остаются только те, кто ещё в комнате
  return people.filter((p) => p.x < ROOM.width);
}
