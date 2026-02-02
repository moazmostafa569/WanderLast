document.getElementById("current-datetime").innerHTML = localStorage.getItem("Time Header")
document.getElementById("longweek-selection-flag").setAttribute("src", `https://flagcdn.com/w40/${localStorage.getItem("Country Code")}.png`)
document.getElementById("longweek-selection-name").innerHTML = localStorage.getItem("Country Name")
document.getElementById("longWeekYear").innerHTML = localStorage.getItem("Global Year")
document.getElementById("plans-count").textContent = localStorage.getItem("WanderLast Plans") ? JSON.parse(localStorage.getItem("WanderLast Plans")).length : 0;

setInterval(() => {
    document.getElementById("loading-overlay").classList.add("hidden");
}, 1000);

if (localStorage.getItem("Country Name")) {
    document.getElementById("long-weekends-content").classList.remove("hidden")
}

fetch(`https://date.nager.at/api/v3/LongWeekend/${localStorage.getItem("Global Year")}/${localStorage.getItem("Country Code")}`)
    .then(res => res.json())
    .then(data => {
        let lwContent = document.getElementById("lw-content");
        data.forEach((lw, index) => {
            const lwDiv = document.createElement("div");
            lwDiv.className = "lw-card";
            const lwHeader = document.createElement("div");
            lwHeader.className = "lw-card-header";
            const lwBadge = document.createElement("span");
            lwBadge.className = "lw-badge";
            lwBadge.innerHTML = `<i class="fa-solid fa-calendar-days"></i> ${lw.dayCount} Days`;
            const holydayActionBtn = document.createElement("button");
            holydayActionBtn.className = "holiday-action-btn";

            // Check if long weekend is already saved
            const lwKey = `LongWeek Event-${lw.startDate}`;
            const isSaved = localStorage.getItem(lwKey) !== null;
            const heartClass = isSaved ? "fa-solid" : "fa-regular";
            holydayActionBtn.innerHTML = `<i class="${heartClass} fa-heart"></i>`;
            if (isSaved) {
                holydayActionBtn.classList.add("saved");
            }

            const lW1 = document.createElement("h3");
            lW1.textContent = `Long Weekend #${index + 1}`;
            const lW1Dates = document.createElement("div");
            lW1Dates.className = "lw-dates";
            lW1Dates.innerHTML = `<i class="fa-regular fa-calendar"></i> ${new Date(lw.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} - ${new Date(lw.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
            const infoBox = document.createElement("div");
            holydayActionBtn.addEventListener("click", function () {
                // Toggle the heart icon and save to localStorage
                const isSaved = holydayActionBtn.classList.contains("saved");
                if (!isSaved) {
                    const newHolidayEvent = {
                        id: Date.now(),
                        data: lw,
                        savedAt: new Date().toISOString(),
                        type: 'LongWeek'
                    };
                    const existingPlans = JSON.parse(localStorage.getItem("WanderLast Plans")) || [];
                    existingPlans.push(newHolidayEvent);
                    localStorage.setItem("WanderLast Plans", JSON.stringify(existingPlans));
                    holydayActionBtn.classList.add("saved");
                    holydayActionBtn.innerHTML = `<i class="fa-solid fa-heart"></i>`;
                }
                else {
                    const existingPlans = JSON.parse(localStorage.getItem("WanderLast Plans")) || [];
                    const updatedPlans = existingPlans.filter(plan => plan.type !== 'LongWeek');
                    localStorage.setItem("WanderLast Plans", JSON.stringify(updatedPlans));
                    holydayActionBtn.classList.remove("saved");

                    setInterval(() => {
                        `<div class="toast info">
    <i data-fa-i2svg=""><svg class="svg-inline--fa fa-circle-info" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="circle-info" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"></path></svg></i>
    <span>Already saved!</span>
    <button class="toast-close" onclick="this.parentElement.remove()">
      <i data-fa-i2svg=""><svg class="svg-inline--fa fa-xmark" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="xmark" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"></path></svg></i>
    </button>
  </div>`}, 3000);
                        holydayActionBtn.innerHTML = `<i class="fa-regular fa-heart"></i>`;
                    }


            });



            // Check if bridge day is required
            if (lw.needBridgeDay) {
                infoBox.className = "lw-info-box warning";
                infoBox.innerHTML = `<i data-fa-i2svg=""><svg class="svg-inline--fa fa-circle-info" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="circle-info" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"></path></svg></i> Requires taking a bridge day off`;
            } else {
                infoBox.className = "lw-info-box success";
                infoBox.innerHTML = `<i class="fa-solid fa-check-circle"></i> No extra days off needed!`;
            }


            // Create days visual - generate days between startDate and endDate
            const daysVisual = document.createElement("div");
            daysVisual.className = "lw-days-visual";

            const startDate = new Date(lw.startDate);
            const endDate = new Date(lw.endDate);
            const dayNames = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

            for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
                const dayDiv = document.createElement("div");
                dayDiv.className = "lw-day";
                if (d.getDay() === 0 || d.getDay() === 6) {
                    dayDiv.className = "lw-day weekend";
                }
                const dayName = dayNames[d.getDay()];
                const dayNumber = d.getDate();
                dayDiv.innerHTML = `<span class="name">${dayName}</span><span class="num"> ${dayNumber}</span>`;
                daysVisual.appendChild(dayDiv);
            }

            lwHeader.appendChild(lwBadge);
            lwHeader.appendChild(holydayActionBtn);
            lwDiv.appendChild(lwHeader);
            lwDiv.appendChild(lW1);
            lwDiv.appendChild(lW1Dates);
            lwDiv.appendChild(infoBox);
            lwDiv.appendChild(daysVisual);
            lwContent.appendChild(lwDiv);
        });
    })