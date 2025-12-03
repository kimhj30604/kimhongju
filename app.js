const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const dateInput = document.getElementById("dateInput");
const pushInput = document.getElementById("pushInput");
const sitInput = document.getElementById("sitInput");
const runInput = document.getElementById("runInput");
const tableBody = document.querySelector("#recordTable tbody");
const canvas = document.getElementById("chart");

let records = [];
let chart = null;

function timeToSec(time) {
  if (!time.includes(":")) return 0;
  const p = time.split(":");
  return Number(p[0]) * 60 + Number(p[1]);
}

function evaluate(push, sit, run) {
  let score = 0;
  if (push >= 40) score++;
  if (sit >= 40) score++;
  if (run <= 540) score++;

  if (score === 3) return "우수";
  if (score === 2) return "양호";
  if (score === 1) return "보통";
  return "미흡";
}

function drawChart() {
  if (records.length === 0) return;

  const labels = records.map(r => r.date);
  const pushData = records.map(r => r.push);
  const sitData = records.map(r => r.sit);
  const runData = records.map(r => timeToSec(r.run) / 60);

  if (chart) chart.destroy();

  chart = new Chart(canvas, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [
        {
          label: "팔굽",
          data: pushData
        },
        {
          label: "윗몸",
          data: sitData
        },
        {
          label: "1.5km(분)",
          data: runData,
          type: "line"
        }
      ]
    }
  });
}

addBtn.addEventListener("click", () => {
  const record = {
    date: dateInput.value,
    push: Number(pushInput.value),
    sit: Number(sitInput.value),
    run: runInput.value
  };

  if (!record.date || !record.push || !record.sit || !record.run) {
    alert("모든 값을 입력하세요!");
    return;
  }

  record.grade = evaluate(record.push, record.sit, timeToSec(record.run));
  records.push(record);

  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${record.date}</td>
    <td>${record.push}</td>
    <td>${record.sit}</td>
    <td>${record.run}</td>
    <td>${record.grade}</td>
  `;
  tableBody.appendChild(tr);

  drawChart();
});

clearBtn.addEventListener("click", () => {
  tableBody.innerHTML = "";
  records = [];
  if (chart) {
    chart.destroy();
    chart = null;
  }
});
