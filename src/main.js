import './style.css';

const dot = document.getElementById('dot');
const score = document.getElementById('score');
let points = 0;

function move() {
    dot.style.left = `${10 + Math.random() * 80}%`;
    dot.style.top = `${15 + Math.random() * 75}%`;
}

dot.addEventListener('click', () => {
    points += 1;
    score.textContent = `Score: ${points}`;
    move();
});

move();
this is not javascript {
