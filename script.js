
let deployments = 0;

function deployApp() {
    deployments++;

    document.getElementById("appStatus").innerText = "Running";
    document.getElementById("appStatus").className = "green";

    document.getElementById("buildStatus").innerText = "Successful";

    document.getElementById("totalDeployments").innerText = deployments;

    document.getElementById("message").innerText =
        "Application deployed successfully!";

    addHistory("Success");
}

function stopApp() {
    document.getElementById("appStatus").innerText = "Stopped";
    document.getElementById("appStatus").className = "";

    document.getElementById("message").innerText =
        "Application stopped.";

    document.getElementById("buildStatus").innerText = "Not Started";
}

function addHistory(status) {
    const history = document.getElementById("history");

    if (deployments === 1) {
        history.innerHTML = "";
    }

    const row = document.createElement("tr");

    const time = new Date().toLocaleTimeString();

    row.innerHTML = `
        <td>#${deployments}</td>
        <td style="color:green">${status}</td>
        <td>${time}</td>
    `;

    history.prepend(row);
}
