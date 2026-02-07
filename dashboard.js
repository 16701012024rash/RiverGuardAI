let penalties = 0;

function simulateDetection() {
  document.getElementById("dumpingStatus").innerText = "Garbage Detected!";
  document.getElementById("alertText").innerText = "Dumping detected near riverbank!";
  document.getElementById("lastDetection").innerText = new Date().toLocaleTimeString();
}

function issuePenalty() {
  penalties++;
  document.getElementById("penaltyCount").innerText = penalties;
}

function notifyCleaning() {
  document.getElementById("cleaningStatus").innerText = "Team Notified";
}

/* Charts */

const ctx1 = document.getElementById('detectionGraph');
new Chart(ctx1, {
  type: 'bar',
  data: {
    labels: ['Mon','Tue','Wed','Thu','Fri','Sat'],
    datasets: [{
      label: 'Dumping Events',
      data: [2,3,1,4,2,5]
    }]
  }
});

const ctx2 = document.getElementById('penaltyGraph');
new Chart(ctx2, {
  type: 'line',
  data: {
    labels: ['Mon','Tue','Wed','Thu','Fri','Sat'],
    datasets: [{
      label: 'Penalties Issued',
      data: [1,2,1,3,2,4]
    }]
  }
});
