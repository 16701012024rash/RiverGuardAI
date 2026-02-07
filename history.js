/* Graph 1: Dumping detections */
const ctx1 = document.getElementById('detectionGraph');

new Chart(ctx1, {
  type: 'bar',
  data: {
    labels: ['Mon','Tue','Wed','Thu','Fri','Sat'],
    datasets: [{
      label: 'Dumping Detections',
      data: [2, 3, 1, 4, 2, 5]
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        labels: { color: "white" }
      }
    },
    scales: {
      x: {
        ticks: { color: "white" }
      },
      y: {
        ticks: { color: "white" }
      }
    }
  }
});


/* Graph 2: Penalties */
const ctx2 = document.getElementById('penaltyGraph');

new Chart(ctx2, {
  type: 'line',
  data: {
    labels: ['Mon','Tue','Wed','Thu','Fri','Sat'],
    datasets: [{
      label: 'Penalties Issued',
      data: [1, 2, 1, 3, 2, 4]
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        labels: { color: "white" }
      }
    },
    scales: {
      x: {
        ticks: { color: "white" }
      },
      y: {
        ticks: { color: "white" }
      }
    }
  }
});


/* Table Data */

const historyEvents = [
  {date:"10 Feb", time:"10:30 AM", event:"Garbage Detected", status:"Alert Sent"},
  {date:"10 Feb", time:"10:35 AM", event:"Penalty Issued", status:"Completed"},
  {date:"10 Feb", time:"11:00 AM", event:"Cleaning Team Notified", status:"In Progress"},
  {date:"11 Feb", time:"09:20 AM", event:"Garbage Detected", status:"Alert Sent"}
];

const tableBody = document.getElementById("historyData");

if (tableBody) {
  tableBody.innerHTML = ""; // prevents duplication

  historyEvents.forEach(e => {
    let row = `<tr>
      <td>${e.date}</td>
      <td>${e.time}</td>
      <td>${e.event}</td>
      <td>${e.status}</td>
    </tr>`;
    tableBody.innerHTML += row;
  });
}


/* Simulated Live Alerts Counter */

setInterval(() => {
  const alerts = document.getElementById("alertsToday");
  if (alerts) {
    alerts.innerText = Math.floor(Math.random() * 5) + 1;
  }
}, 5000);
