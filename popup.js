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
        
        // 0 late minutes is valid (e.g. start of a new month); only bail if nothing was saved.
        if (!data.lateCalcResult) {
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

        const perDay = data.lateCalcResult?.perDayAllowance;
        const daysLeft = Number(data.lateCalcResult?.remainingWorkingDays || 0);
        const perDayEl = document.getElementById("per-day");
        const perDayNote = document.getElementById("per-day-note");
        if (daysLeft > 0 && perDay != null) {
            perDayEl.textContent = perDay + " min";
            perDayNote.textContent = `over ${daysLeft} working day${daysLeft === 1 ? "" : "s"} left`;
        } else {
            perDayEl.textContent = "–";
            perDayNote.textContent = "no working days left this month";
        }
    });
});
