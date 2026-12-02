const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const menuButton = document.getElementById("menu-btn");
const dropdown = document.getElementById("dropdown");

function setMenuOpen(open) {
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    dropdown.setAttribute("aria-hidden", String(!open));
    dropdown.classList.toggle("open", open);
}

menuButton.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("click", (event) => {
    if (!event.target.closest("#topbar")) {
        setMenuOpen(false);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.focus();
    }
});

//var

let game = {
    speed: 400,
    bulletSpeed: 800
};

let player = {
    width: 230,
    height: 300,
    direction: 0,
    x: 385,
    y: 230,
};

let rifle = {
    x: 470,
    y: 370,
    width: 250,
    height: 50,
    direction: 0
};

let bg = {
    x: -500,
    y: 0
};

const bullets = [];
const bulletWidth = 30;
const bulletHeight = 8;

//define img

const background1 = new Image();
const playerSprite = new Image();
const gun = new Image();
const bullet = new Image();

const pressedKeys = new Set();
let previousTimestamp = null;

//img src

background1.src = "img/rooms/room1.svg";
gun.src = "img/items/rifle.svg";
bullet.src = "img/items/bullet.svg";

//keypresses

window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    pressedKeys.add(key);

    if (key === "z" && !event.repeat) {
        const direction = rifle.direction === 1 ? -1 : 1;
        bullets.push({
            x: direction > 0 ? rifle.x + rifle.width : rifle.x - bulletWidth,
            y: rifle.y + (rifle.height - bulletHeight) / 2,
            direction
        });
    }
});

window.addEventListener("keyup", (event) => {
    pressedKeys.delete(event.key.toLowerCase());
});

//even listeners

//functions

//cookies

function getCookie(name) {
    const cookies = document.cookie.split('; ');
    for (let cookie of cookies) {
        const [key, value] = cookie.split('=');
        if (key === name) {
            return decodeURIComponent(value);
        }
    }
    return null;
}

function makeCookie(name, value, days) {
    const seconds = days * 86400;
    document.cookie = `${name}=${encodeURIComponent(value)}; max-age=${seconds}; path=/`;
}

function deleteCookie(name) {
    document.cookie = `${name}=; max-age=0; path=/`;
}

//gameloop

function renderLoop(timestamp) {
    const deltaTime = previousTimestamp === null
        ? 0
        : Math.min((timestamp - previousTimestamp) / 1000, 0.05);
    previousTimestamp = timestamp;

    //clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    //draw img

    if (player.direction === 0) {
        playerSprite.src = "img/player/playerForward.svg";
    } else if (player.direction === 1) {
        playerSprite.src = "img/player/playerLeft.svg";
    } else if (player.direction === 2) {
        playerSprite.src = "img/player/playerRight.svg";
    }

    if (background1.complete && background1.naturalWidth > 0) {
        ctx.drawImage(background1, bg.x, bg.y);
    }

    if (playerSprite.complete && playerSprite.naturalWidth > 0) {
        ctx.drawImage(playerSprite, player.x, player.y, player.width, player.height);
    }

    ctx.save();
    if (rifle.direction === 1) {
        ctx.translate(rifle.x * 2 + rifle.width, 0);
        ctx.scale(-1, 1);
        rifle.x = 300;
    } else {
        rifle.x = 420;
    }

    if (gun.complete && gun.naturalWidth > 0) {
        ctx.drawImage(gun, rifle.x, rifle.y, rifle.width, rifle.height);
    }

    ctx.restore();

    for (let i = bullets.length - 1; i >= 0; i--) {
        const currentBullet = bullets[i];
        currentBullet.x += currentBullet.direction * game.bulletSpeed * deltaTime;

        if (currentBullet.x > canvas.width || currentBullet.x + bulletWidth < 0) {
            bullets.splice(i, 1);
        } else if (bullet.complete && bullet.naturalWidth > 0) {
            ctx.drawImage(bullet, currentBullet.x, currentBullet.y, bulletWidth, bulletHeight);
        }
    }

    //other

    if (pressedKeys.has("arrowleft")) {
        player.direction = 1;
        rifle.direction = 1;
        bg.x += game.speed * deltaTime;
    } else if (pressedKeys.has("arrowright")) {
        player.direction = 2;
        rifle.direction = 0;
        bg.x -= game.speed * deltaTime;
    } else if (pressedKeys.has("z")) {

    } else {
        player.direction = 0;
    }

    //other files

    requestAnimationFrame(renderLoop);
}

requestAnimationFrame(renderLoop);