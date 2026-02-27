let questionList = [
"Feeling overwhelmed with work?",
"Difficulty sleeping?",
"Lack of concentration?",
"Feeling anxious frequently?",
"Irritated easily?",
"Headaches or fatigue?",
"Low motivation?",
"Work-life imbalance?"
];

function loadQuestions(){
    let questionHTML = "";
    questionList.forEach((q,i)=>{
        questionHTML += `
            <p>${q}</p>
            <input type="number" min="1" max="5" id="q${i}" placeholder="Rate 1-5" autocomplete="off">
        `;
    });
    document.getElementById("questions").innerHTML = questionHTML;
}

function calculateStress(){
    let total = 0;
    for(let i=0;i<questionList.length;i++){
        let value = parseInt(document.getElementById("q"+i).value) || 0;
        total += value;
    }

    let level = "";
    let percent = (total / 40) * 100;

    if(percent < 40){
        level = "Low Stress \u{1F60A}";
    } else if(percent < 70){
        level = "Medium Stress \u{1F610}";
    } else {
        level = "High Stress \u{1F61F}";
    }

    document.getElementById("result").innerHTML =
        `<p class="level">Stress Level: ${level}</p>
         <p>Score: ${percent.toFixed(2)}%</p>`;

    drawChart(percent);
}

function drawChart(percent){
    let canvas = document.getElementById("chart");
    let ctx = canvas.getContext("2d");

    ctx.clearRect(0,0,300,300);

    let endAngle = (percent/100) * 2 * Math.PI;

    ctx.beginPath();
    ctx.moveTo(150,150);
    ctx.fillStyle = "#e74c3c";
    ctx.arc(150,150,100,0,endAngle);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(150,150);
    ctx.fillStyle = "#2ecc71";
    ctx.arc(150,150,100,endAngle,2*Math.PI);
    ctx.fill();
}

function generateSchedule(){
    let study = document.getElementById("studyHours").value;
    let exercise = document.getElementById("exerciseHours").value;
    let sleep = document.getElementById("sleepHours").value;
    let screen =document.getElementById("screentime").value;

    document.getElementById("scheduleResult").innerHTML = `
        <h3>Your Daily Plan</h3>
        <p>📚 Study: ${study} hrs</p>
        <p>🏃 Exercise: ${exercise} hrs</p>
        <p>😴 Sleep: ${sleep} hrs</p>
        <p>📱 Screen Time:${screen} hrs</p>
    `;
}