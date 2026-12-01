let totalXp = Number(localStorage.getItem("totalXp")) || 0;
let completedCount = Number(localStorage.getItem("completedCount")) || 0;

function getLevel(xp){
    return Math.floor(xp/100) +1;
}

function save() {
    localStorage.setItem("totalXp", totalXp);
    localStorage.setItem("completedCount", completedCount);
}

function render() {
    const level = document.querySelector("#level");
    const xpBar = document.querySelector("#xp-bar");
    const count = document.querySelector("#completed-count");

    if (level) level.textContent = 'Lv. ' + getLevel(totalXp);
    if (xpBar) xpBar.style.width = (totalXp % 100) + '%';
    if (count) count.textContent = completedCount;
}

const buttons = document.querySelectorAll('.quest-card button');

buttons.forEach(function (button) {
    button.addEventListener('click', function () {
        const card = button.closest('.quest-card');
        const xp = Number(card.dataset.xp);

        const levelBefore = getLevel(totalXp);
        totalXp = totalXp + xp;
        completedCount = completedCount + 1;
        save ();
        render ();
        
        //레벨업 알림
        const levelAfter = getLevel(totalXp);
        if (levelAfter > levelBefore) {
            alert('축하합니다! 레벨업 하셨습니다! 현재 레벨: ' + levelAfter);
        }
    });
});

//4. 페이지가 열릴 떄 한 번 렌더링
render();
