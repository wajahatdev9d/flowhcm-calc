function formatHourMin(totalMinutes) {  
    const hours = Math.floor(totalMinutes / 60);  
    const minutes = Math.round(totalMinutes % 60);  
    return `${hours}:${minutes.toString().padStart(2, "0")}`;  
}  
  
document.addEventListener("DOMContentLoaded", () => {  
    const MONTHLY_LIMIT_MIN = 8 * 60; // 8 hours  
  
chrome.storage.local.get(["lateCalcResult"], data => {   
        const lateMinutes = Number(data.lateCalcResult?.penaltyMinutes || 0);  
        const totalMinutes = Number(data.lateCalcResult?.totalMinutes || 0);
        const remainingFlex = Number(data.lateCalcResult?.remainingFlex || 0);
        
        if (!totalMinutes) {  
            document.getElementById("status").textContent = "No data yet";  
            return;  
        }  
   
        document.getElementById("status").textContent = "Late Summary";  
        document.getElementById("late-min").textContent =  
            totalMinutes.toFixed(2) + " min";  
        document.getElementById("late-hr").textContent =  
            formatHourMin(totalMinutes) + " hr";  
        document.getElementById("rem-min").textContent =  
            remainingFlex.toFixed(2) + " min";  
        document.getElementById("rem-hr").textContent =  
            formatHourMin(remainingFlex) + " hr";  

        renderDays(data.lateCalcResult?.days);
    });
});  

function renderDays(days) {
    if (!Array.isArray(days) || !days.length) return;

    const table = document.getElementById("days");
    const tbody = table.querySelector("tbody");
    tbody.innerHTML = "";

    days.forEach(d => {
        const tr = document.createElement("tr");

        const dateTd = document.createElement("td");
        dateTd.textContent = d.date;
        if (/h\/d|half day/i.test(d.flag || "")) {
            const tag = document.createElement("span");
            tag.className = "tag";
            tag.textContent = "H/D";
            dateTd.appendChild(tag);
        }

        const lateTd = document.createElement("td");
        lateTd.textContent = d.minutes ? d.minutes + " min" : "–";
        if (!d.minutes) lateTd.className = "muted";

        const remTd = document.createElement("td");
        remTd.textContent = d.remaining + " min";
        remTd.className = d.remaining < 0 ? "warn" : "ok";

        tr.append(dateTd, lateTd, remTd);
        tbody.appendChild(tr);
    });

    table.hidden = false;
}
