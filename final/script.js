// js
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const speed = 0.7;
const totalBalls = 20;
const width = (canvas.width = canvas.clientWidth);
const height = (canvas.height = canvas.clientHeight);
const enteredDisplay = document.querySelector("#entered");
// const clearButton = document.querySelector("#clear");
const phoneDisplay = document.querySelector("#phone-display");
const countryCode = document.querySelector("#country-code");
const deleteBtn = document.querySelector("#delete-btn");
const form = document.querySelector("#phone-form");
const entered = [];


function updateDisplay() {
  phoneDisplay.value = entered.join("");
  if (enteredDisplay) enteredDisplay.textContent = "Entered: " + entered.join("");
}

// clearButton.addEventListener("click", () => {
//   entered.length = 0;
//   updateDisplay();
// });

// function updateDisplay() {
//   phoneDisplay.value = entered.join("");
//   if (enteredDisplay) enteredDisplay.textContent = "Entered: " + entered.join("");
//   // enteredDisplay.textContent = "Entered: " + entered.join("");
// }


deleteBtn.addEventListener("click", () => {
  entered.pop();
  updateDisplay();
  function showAlert() {
    alert("DELETE");
  }
  showAlert();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Submitted:", countryCode.value.trim() + entered.join(""));
  function showAlertS() {
    alert("SUBMITTED");
  }
  showAlertS();
});
function updatenumber(digits){
  entered.push(digits);
  updateDisplay();
}

const ballRadius = 60;

//  random number

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

//random color

function randomRGB() {
  // return `rgb(${random(0, 255)},${random(0, 255)},${random(0, 255)})`;
  const hue = Math.floor(Math.random() * 360);
  const saturation = Math.floor(Math.random() * 30) + 70; 
  const lightness = Math.floor(Math.random() * 10) + 80;
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

class Ball {
  constructor(x, y, velX, velY, color, size, digit) {
    this.x = x;
    this.y = y;
    this.velX = velX;
    this.velY = velY;
    this.color = color;
    this.size = size;
    this.digit = digit;
  }

  draw() {
    ctx.beginPath();
    ctx.fillStyle = this.color;
    ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
    ctx.fill();
  }

  // drawNumber() {
  //   ctx.fillStyle = "black";
  //   ctx.font = `${this.size}px Lato, sans-serif`;
  //   ctx.textAlign = "center";
  //   ctx.textBaseline = "middle";
  //   ctx.fillText(1, this.x, this.y);
  //   ctx.fillText(2, this.x, this.y);
  //   ctx.fillText(3, this.x, this.y);
  //   ctx.fillText(4, this.x, this.y);
  //   ctx.fillText(5, this.x, this.y);
  //   ctx.fillText(6, this.x, this.y);
  //   ctx.fillText(7, this.x, this.y);
  //   ctx.fillText(8, this.x, this.y);
  //   ctx.fillText(9, this.x, this.y);
  //   ctx.fillText(0, this.x, this.y);
    
  // }
  drawNumber() {
    ctx.fillStyle = "black";
    ctx.font = `${this.size}px Lato, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(this.digit, this.x, this.y);
  }

  update() {
    if (this.x + this.size >= width || this.x - this.size <= 0) {
      this.velX = -this.velX;
    }

    if (this.y + this.size >= height || this.y - this.size <= 0) {
      this.velY = -this.velY;
    }

    this.x += this.velX;
    this.y += this.velY;
  }

  collisionDetect() {
    for (const ball of balls) {
      if (this !== ball) {
        const dx = this.x - ball.x;
        const dy = this.y - ball.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.size + ball.size) {
          ball.color = this.color = randomRGB();
        }
      }
    }
  }
}

const balls = [];

while (balls.length < totalBalls) {
  const size = ballRadius;
  //inital constructors for Ball
  const ball = new Ball(
    random(size, width - size),
    random(size, height - size),
    random(-7, 7) * speed,
    random(-7, 7) * speed,
    randomRGB(),
    size,
    balls.length % 10
  );

  balls.push(ball);
}
canvas.addEventListener("click", (event) => {
  
  const rect = canvas.getBoundingClientRect();
  const clickX = (event.clientX - rect.left);
  const clickY = (event.clientY - rect.top);
//   const dx = clickX - ball.x;
//   const dy = clickY - ball.y;
//   if (Math.sqrt(dx * dx + dy * dy) <= ball.size) {
//     console.log("Clicked digit:", ball.digit);
//example code for mouse to canvas position
//  function getMousePosition(canvas, event) {
//             let rect = canvas.getBoundingClientRect();
//             let x = event.clientX - rect.left;
//             let y = event.clientY - rect.top;
//       display pixels to drawing pixels.
//         }
// const element = document.querySelector('#my-element');
// const rect = element.getBoundingClientRect();
// console.log(rect.top, rect.left, rect.width, rect.height);
//stackoverflow
//----------------------------------------
//     entered.push(ball.digit);
//     const ball = balls[i];
//     const dx = clickX - ball.x;
//     const dy = clickY - ball.y;
//     break;

function showAler1t() {alert("NUMBER ADDED");}
let clicked = null;

  for (const ball of balls) {
    const dx = clickX - ball.x;
    const dy = clickY - ball.y;
    // lets the click be anywhere on the ball
    if (Math.sqrt(dx * dx + dy * dy) <= ball.size) {
      clicked = ball;
    }
  }
  if (clicked) {
    entered.push(clicked.digit);
    updateDisplay();
    clicked.velX = random(-8, 9) * speed;
    clicked.velY = random(-8, 5) * speed;

    showAler1t();
  }
});
function loop() {
  ctx.fillStyle = "rgb(0 0 0 / 25%)";
  ctx.fillRect(0, 0, width, height);

 
  for (const ball of balls) {
    ball.draw();
  }

  
  for (const ball of balls) {
    ball.drawNumber(); 
    ball.update();
    ball.collisionDetect();
  }
  requestAnimationFrame(loop);
}

loop();


// const canvas = document.querySelector("canvas");
// const ctx = canvas.getContext("2d");
// const speed = 1;
// const totalBalls = 50;
// const width = (canvas.width = window.innerWidth);
// const height = (canvas.height = window.innerHeight);

// // function to generate random number

// function random(min, max) {
//   return Math.floor(Math.random() * (max - min + 1)) + min;
// }

// // function to generate random color

// function randomPastel() {
//   return `hsl(${random(0, 360)}, 70%, 85%)`;
// }
// class Ball {
//   constructor(x, y, velX, velY, color, size) {
//     this.x = x;
//     this.y = y;
//     this.velX = velX;
//     this.velY = velY;
//     this.color = color;
//     this.size = size;
//     this.digit = random(0, 9);
    
//   }
//   draw() {
//     ctx.beginPath();
//     ctx.fillStyle = this.color;
//     ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
//     ctx.fill();
//     ctx.fillStyle = "black";
//     ctx.font = `${this.size}px Lato`;
//     ctx.textAlign = "center";
//     ctx.textBaseline = "middle";
//     ctx.fillText(this.digit, this.x, this.y);
 

//   }
//   update() {
//     if (this.x + this.size >= width) {
//       this.velX = -this.velX;
//     }

//     if (this.x - this.size <= 0) {
//       this.velX = -this.velX;
//     }

//     if (this.y + this.size >= height) {
//       this.velY = -this.velY;
//     }

//     if (this.y - this.size <= 0) {
//       this.velY = -this.velY;
//     }

//     this.x += this.velX;
//     this.y += this.velY;
//   }
//   collisionDetect() {
//     for (const ball of balls) {
//       if (this !== ball) {
//         const dx = this.x - ball.x;
//         const dy = this.y - ball.y;
//         const distance = Math.sqrt(dx * dx + dy * dy);

//         if (distance < this.size + ball.size) {
//           ball.color = this.color = randomPastel();
//         }
//       }
//     }
//   }
// }

// const balls = [];

// while (balls.length < totalBalls)  {
//   const size = random(10, 50);
//   const ball = new Ball(
//     // ball position always drawn at least one ball width
//     // away from the edge of the canvas, to avoid drawing errors
//     random(0 + size, width - size),
//     random(0 + size, height - size),
//     random(-7, 7),
//     random(-7, 7),
//     randomPastel(),
//     size,
//   );

//   balls.push(ball);
// }

// function loop() {
//   ctx.fillStyle = "rgb(0 0 0 / 25%)";
//   ctx.fillRect(0, 0, width, height);

//   for (const ball of balls) {
//     ball.draw();
//     ball.update();
//     ball.collisionDetect();
//   }

//   requestAnimationFrame(loop);
// }

// loop();\
// balls! code to reference