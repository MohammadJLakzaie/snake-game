const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
// Snake setup
let snake = [{ x: 0, y: 0 }];
let direction = "right"; // جهت اولیه
const grid = 25; // اندازه هر خانه
let speed = 150; // هر 150ms یک گام
let lastMoveTime = 0;
let star = 0;
const stare = document.querySelector(".stare");
const playbtn = document.querySelector(".play");
// کنترل غذا
let food = { x: 100, y: 100 };
// Flag برای Pause / Resume
let isRunning = true;
// کیبورد
document.addEventListener("keydown", (e) => {
    switch (e.key) {
        case "ArrowUp":
            if (direction !== "down")
                direction = "up";
            break;
        case "ArrowDown":
            if (direction !== "up")
                direction = "down";
            break;
        case "ArrowLeft":
            if (direction !== "right")
                direction = "left";
            break;
        case "ArrowRight":
            if (direction !== "left")
                direction = "right";
            break;
        case " ": // Space برای Pause/Resume
            isRunning = !isRunning;
            if (isRunning)
                requestAnimationFrame(gameLoop);
            break;
    }
});
// رسم Snake و Food
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // رسم Snake
    ctx.fillStyle = "green";
    snake.forEach(segment => {
        ctx.fillRect(segment.x, segment.y, grid, grid);
    });
    // رسم غذا
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, grid, grid);
}
// حرکت Snake
function update() {
    // آخرین بخش Snake
    const head = Object.assign({}, snake[0]);
    // تغییر موقعیت بر اساس جهت
    switch (direction) {
        case "right":
            head.x += grid;
            break;
        case "left":
            head.x -= grid;
            break;
        case "up":
            head.y -= grid;
            break;
        case "down":
            head.y += grid;
            break;
    }
    // بررسی برخورد با دیوار
    if (head.x < 0 || head.y < 0 || head.x >= canvas.width || head.y >= canvas.height) {
        alert(`Game Over! your score is : ${star}`);
        // ریست بازی
        snake = [{ x: 0, y: 0 }];
        direction = "right";
        speed = 200;
        star = 0;
        stare.textContent = star;
        playbtn.textContent = "Play";
        return;
    }
    // بررسی برخورد با خود Snake
    if (snake.some(seg => seg.x === head.x && seg.y === head.y)) {
        alert(`Game Over! your score is : ${star}`);
        snake = [{ x: 0, y: 0 }];
        direction = "right";
        speed = 200;
        star = 0;
        stare.textContent = star;
        playbtn.textContent = "Play";
        return;
    }
    // اضافه کردن head
    snake.unshift(head);
    // بررسی خوردن غذا
    if (head.x === food.x && head.y === food.y) {
        // غذا جدید
        food.x = Math.floor(Math.random() * (canvas.width / grid)) * grid;
        food.y = Math.floor(Math.random() * (canvas.height / grid)) * grid;
        star = star + 1;
        stare.textContent = star;
    }
    else {
        // حذف دم Snake اگر غذا نخورده
        snake.pop();
    }
}
// gameLoop با کنترل سرعت
function gameLoop(timestamp) {
    if (!isRunning)
        return; // Pause
    if (!lastMoveTime)
        lastMoveTime = timestamp;
    const delta = timestamp - lastMoveTime;
    if (delta >= speed) {
        update();
        lastMoveTime = timestamp;
    }
    draw();
    requestAnimationFrame(gameLoop);
}
// شروع بازی
// requestAnimationFrame(gameLoop);
playbtn.addEventListener("click", () => {
    requestAnimationFrame(gameLoop);
    playbtn.textContent = "stop";
});
