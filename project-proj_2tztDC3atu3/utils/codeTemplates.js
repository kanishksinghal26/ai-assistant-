/**
 * Library of pre-baked code templates for InfinityX Coding Mode
 */
window.codeTemplates = {
    snake: {
        title: "Snake Game",
        code: `<!DOCTYPE html>
<html>
<head>
    <title>Snake Game</title>
    <style>
        body { background: #1a1a1a; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; font-family: sans-serif; color: white; }
        canvas { border: 2px solid #4da6ff; box-shadow: 0 0 20px rgba(77, 166, 255, 0.2); }
        .score { position: absolute; top: 20px; font-size: 24px; }
    </style>
</head>
<body>
    <div class="score">Score: <span id="score">0</span></div>
    <canvas id="game" width="400" height="400"></canvas>
    <script>
        const canvas = document.getElementById('game');
        const ctx = canvas.getContext('2d');
        const scoreEl = document.getElementById('score');
        
        let speed = 7;
        let tileCount = 20;
        let tileSize = canvas.width / tileCount - 2;
        let headX = 10;
        let headY = 10;
        let xVelocity = 0;
        let yVelocity = 0;
        let appleX = 5;
        let appleY = 5;
        let trail = [];
        let tail = 5;
        let score = 0;

        function drawGame() {
            changeSnakePosition();
            let result = isGameOver();
            if (result) return;

            clearScreen();
            checkAppleCollision();
            drawApple();
            drawSnake();
            drawScore();
            setTimeout(drawGame, 1000 / speed);
        }

        function isGameOver() {
            let gameOver = false;
            if (yVelocity === 0 && xVelocity === 0) return false;
            
            if (headX < 0 || headX === tileCount || headY < 0 || headY === tileCount) gameOver = true;

            for (let i = 0; i < trail.length; i++) {
                if (trail[i].x === headX && trail[i].y === headY) gameOver = true;
            }

            if (gameOver) {
                ctx.fillStyle = "white";
                ctx.font = "50px Verdana";
                ctx.fillText("Game Over!", canvas.width / 6.5, canvas.height / 2);
            }
            return gameOver;
        }

        function drawScore() {
            scoreEl.innerText = score;
        }

        function clearScreen() {
            ctx.fillStyle = '#1a1a1a';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        function drawSnake() {
            ctx.fillStyle = '#4da6ff';
            for (let i = 0; i < trail.length; i++) {
                ctx.fillRect(trail[i].x * tileCount, trail[i].y * tileCount, tileSize, tileSize);
            }

            trail.push({ x: headX, y: headY });
            while (trail.length > tail) {
                trail.shift();
            }
        }

        function changeSnakePosition() {
            headX = headX + xVelocity;
            headY = headY + yVelocity;
        }

        function drawApple() {
            ctx.fillStyle = '#ff6b6b';
            ctx.fillRect(appleX * tileCount, appleY * tileCount, tileSize, tileSize);
        }

        function checkAppleCollision() {
            if (appleX === headX && appleY === headY) {
                appleX = Math.floor(Math.random() * tileCount);
                appleY = Math.floor(Math.random() * tileCount);
                tail++;
                score++;
                speed += 0.2;
            }
        }

        document.body.addEventListener('keydown', keyDown);

        function keyDown(event) {
            if (event.keyCode == 38) {
                if (yVelocity == 1) return;
                yVelocity = -1;
                xVelocity = 0;
            }
            if (event.keyCode == 40) {
                if (yVelocity == -1) return;
                yVelocity = 1;
                xVelocity = 0;
            }
            if (event.keyCode == 37) {
                if (xVelocity == 1) return;
                yVelocity = 0;
                xVelocity = -1;
            }
            if (event.keyCode == 39) {
                if (xVelocity == -1) return;
                yVelocity = 0;
                xVelocity = 1;
            }
        }

        drawGame();
    <\/script>
</body>
</html>`
    },
    calculator: {
        title: "Modern Calculator",
        code: `<!DOCTYPE html>
<html>
<head>
    <title>Calculator</title>
    <style>
        body { 
            background: #131314; 
            display: flex; 
            justify-content: center; 
            align-items: center; 
            height: 100vh; 
            font-family: 'Segoe UI', sans-serif; 
        }
        .calculator {
            background: #1e1f20;
            padding: 20px;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
            width: 300px;
        }
        #display {
            width: 100%;
            height: 60px;
            background: #2c2c2c;
            border: none;
            border-radius: 10px;
            margin-bottom: 20px;
            font-size: 32px;
            color: white;
            text-align: right;
            padding: 10px;
            box-sizing: border-box;
        }
        .buttons {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 10px;
        }
        button {
            padding: 20px;
            font-size: 18px;
            border: none;
            border-radius: 10px;
            background: #333537;
            color: #e3e3e3;
            cursor: pointer;
            transition: 0.2s;
        }
        button:hover { background: #444746; }
        .op { background: #4da6ff; color: #000; font-weight: bold; }
        .op:hover { background: #8ab4f8; }
        .clear { background: #ff6b6b; color: white; }
        .clear:hover { background: #ff8b8b; }
        .equals { background: #4da6ff; color: black; grid-column: span 2; }
    </style>
</head>
<body>
    <div class="calculator">
        <input type="text" id="display" readonly>
        <div class="buttons">
            <button class="clear" onclick="clearDisplay()">C</button>
            <button onclick="appendToDisplay('/')" class="op">÷</button>
            <button onclick="appendToDisplay('*')" class="op">×</button>
            <button onclick="deleteLast()" class="op">⌫</button>
            
            <button onclick="appendToDisplay('7')">7</button>
            <button onclick="appendToDisplay('8')">8</button>
            <button onclick="appendToDisplay('9')">9</button>
            <button onclick="appendToDisplay('-')" class="op">-</button>
            
            <button onclick="appendToDisplay('4')">4</button>
            <button onclick="appendToDisplay('5')">5</button>
            <button onclick="appendToDisplay('6')">6</button>
            <button onclick="appendToDisplay('+')" class="op">+</button>
            
            <button onclick="appendToDisplay('1')">1</button>
            <button onclick="appendToDisplay('2')">2</button>
            <button onclick="appendToDisplay('3')">3</button>
            <button onclick="calculate()" class="equals" style="grid-row: span 2;">=</button>
            
            <button onclick="appendToDisplay('0')" style="grid-column: span 2;">0</button>
            <button onclick="appendToDisplay('.')">.</button>
        </div>
    </div>

    <script>
        const display = document.getElementById('display');
        
        function appendToDisplay(value) {
            display.value += value;
        }
        
        function clearDisplay() {
            display.value = '';
        }
        
        function deleteLast() {
            display.value = display.value.slice(0, -1);
        }
        
        function calculate() {
            try {
                display.value = eval(display.value);
            } catch (e) {
                display.value = 'Error';
            }
        }
    <\/script>
</body>
</html>`
    },
    login: {
        title: "Glassmorphism Login",
        code: `<!DOCTYPE html>
<html>
<head>
    <title>Login Page</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            font-family: 'Segoe UI', sans-serif;
            background: linear-gradient(45deg, #131314, #2d2d2d);
            overflow: hidden;
        }
        .container {
            position: relative;
            width: 400px;
            height: 400px;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        .container::before {
            content: '';
            position: absolute;
            top: -50px;
            left: -50px;
            width: 150px;
            height: 150px;
            background: linear-gradient(#4da6ff, #9d81f8);
            border-radius: 50%;
        }
        .container::after {
            content: '';
            position: absolute;
            bottom: -50px;
            right: -50px;
            width: 150px;
            height: 150px;
            background: linear-gradient(#ff6b6b, #f8a5c2);
            border-radius: 50%;
        }
        .form {
            position: relative;
            width: 100%;
            padding: 40px;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 20px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 15px 25px rgba(0,0,0,0.2);
            z-index: 10;
        }
        h2 {
            color: #fff;
            margin-bottom: 30px;
            text-align: center;
        }
        .input-box {
            position: relative;
            margin-bottom: 30px;
        }
        .input-box input {
            width: 100%;
            padding: 10px 0;
            font-size: 16px;
            color: #fff;
            margin-bottom: 30px;
            border: none;
            border-bottom: 1px solid #fff;
            outline: none;
            background: transparent;
        }
        .input-box label {
            position: absolute;
            top: 0;
            left: 0;
            padding: 10px 0;
            font-size: 16px;
            color: #fff;
            pointer-events: none;
            transition: .5s;
        }
        .input-box input:focus ~ label,
        .input-box input:valid ~ label {
            top: -20px;
            left: 0;
            color: #4da6ff;
            font-size: 12px;
        }
        button {
            width: 100%;
            padding: 10px 20px;
            background: #4da6ff;
            color: #fff;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
            transition: 0.3s;
        }
        button:hover {
            background: #2daae1;
            transform: translateY(-2px);
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="form">
            <h2>Welcome Back</h2>
            <form>
                <div class="input-box">
                    <input type="text" required>
                    <label>Username</label>
                </div>
                <div class="input-box">
                    <input type="password" required>
                    <label>Password</label>
                </div>
                <button type="button">Sign In</button>
            </form>
        </div>
    </div>
</body>
</html>`
    },
    portfolio: {
        title: "Developer Portfolio",
        code: `<!DOCTYPE html>
<html>
<head>
    <title>Portfolio</title>
    <style>
        body { margin: 0; font-family: 'Inter', sans-serif; background: #0f0f0f; color: #fff; }
        header { padding: 20px 50px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #333; }
        .logo { font-weight: bold; font-size: 24px; color: #4da6ff; }
        nav a { color: #ccc; text-decoration: none; margin-left: 20px; transition: 0.3s; }
        nav a:hover { color: #fff; }
        
        .hero { height: 80vh; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; }
        h1 { font-size: 60px; margin: 0 0 20px; background: linear-gradient(to right, #4da6ff, #9d81f8); -webkit-background-clip: text; color: transparent; }
        p { font-size: 20px; color: #888; max-width: 600px; line-height: 1.6; }
        
        .btn { margin-top: 30px; padding: 12px 30px; background: #4da6ff; color: #000; text-decoration: none; border-radius: 30px; font-weight: bold; transition: 0.3s; }
        .btn:hover { background: #fff; }

        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; padding: 50px; }
        .card { background: #1e1e1e; padding: 20px; border-radius: 10px; border: 1px solid #333; }
        .card h3 { color: #4da6ff; }
    </style>
</head>
<body>
    <header>
        <div class="logo">DevPortfolio</div>
        <nav>
            <a href="#">Work</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
        </nav>
    </header>
    
    <section class="hero">
        <h1>Building the Future</h1>
        <p>I am a Full Stack Developer passionate about creating stunning interactive experiences.</p>
        <a href="#" class="btn">View My Work</a>
    </section>

    <section class="grid">
        <div class="card">
            <h3>Project One</h3>
            <p>A revolutionary AI app built with React.</p>
        </div>
        <div class="card">
            <h3>Project Two</h3>
            <p>E-commerce platform scaling to millions.</p>
        </div>
        <div class="card">
            <h3>Project Three</h3>
            <p>Mobile-first social network design.</p>
        </div>
    </section>
</body>
</html>`
    }
};