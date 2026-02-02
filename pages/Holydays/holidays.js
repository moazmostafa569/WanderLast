document.getElementById("current-datetime").innerHTML = localStorage.getItem("Time Header")
document.getElementById("holidays-selection-flag").setAttribute("src", `https://flagcdn.com/w40/${localStorage.getItem("Country Code")}.png`)
document.getElementById("holidays-selection-name").innerHTML = localStorage.getItem("Country Name")
document.getElementById("holidays-selection-year").innerHTML = localStorage.getItem("Global Year")
document.getElementById("plans-count").textContent = localStorage.getItem("WanderLast Plans") ? JSON.parse(localStorage.getItem("WanderLast Plans")).length : 0;

setInterval(() => {
    document.getElementById("loading-overlay").classList.add("hidden");
}, 1000);

if (localStorage.getItem("Country Name")) {
    document.getElementById("holidays-content").classList.remove("hidden")
}
fetch(`https://date.nager.at/api/v3/PublicHolidays/${localStorage.getItem("Global Year")}/${localStorage.getItem("Country Code")}`)
    .then(res => res.json())
    .then(data => {
        let holydaysContent = document.getElementById("holidays-content");

        console.log(data);
        const holidaysContent = document.getElementById("holidays-content");
        holidaysContent.innerHTML = ""; // Clear previous content

        // Create map of holidays by date for easy lookup
        const holidaysMap = {};
        data.forEach((holiday) => {
            holidaysMap[holiday.date] = holiday;
        });

        data.forEach((holiday) => {
            const holidayCard = document.createElement("div");
            holidayCard.className = "holiday-card";

            const holidayDateBox = document.createElement("div");
            holidayDateBox.className = "holiday-date-box";
            holidayDateBox.innerHTML = `<span class="day">${new Date(holiday.date).getDate()}</span><span class="month">${new Date(holiday.date).toLocaleString('default', { month: 'short' })}</span>`;

            // Check if holiday is already saved
            const isSaved = localStorage.getItem(`Holiday Event-${holiday.date}`) !== null;
            const heartClass = isSaved ? "fa-solid" : "fa-regular";

            const actionBtn = document.createElement("button");
            actionBtn.className = `holiday-action-btn ${isSaved ? 'saved' : ''}`;
            actionBtn.innerHTML = `<i class="${heartClass} fa-heart"></i>`;

            const headerDiv = document.createElement("div");
            headerDiv.className = "holiday-card-header";
            headerDiv.appendChild(holidayDateBox);
            headerDiv.appendChild(actionBtn);

            const titleH3 = document.createElement("h3");
            titleH3.textContent = holiday.localName;

            const nameP = document.createElement("p");
            nameP.className = "holiday-name";
            nameP.textContent = holiday.name;

            const footerDiv = document.createElement("div");
            footerDiv.className = "holiday-card-footer";

            const dayBadgeSpan = document.createElement("span");
            dayBadgeSpan.className = "holiday-day-badge";
            dayBadgeSpan.innerHTML = `<i class="fa-regular fa-calendar"></i> ${new Date(holiday.date).toLocaleDateString('en-US', { weekday: 'long' })}`;

            const typeBadgeSpan = document.createElement("span");
            typeBadgeSpan.className = "holiday-type-badge";
            typeBadgeSpan.textContent = holiday.type;

            footerDiv.appendChild(dayBadgeSpan);
            footerDiv.appendChild(typeBadgeSpan);

            holidayCard.appendChild(headerDiv);
            holidayCard.appendChild(titleH3);
            holidayCard.appendChild(nameP);
            holidayCard.appendChild(footerDiv);

            holidaysContent.appendChild(holidayCard);

            actionBtn.addEventListener("click", function () {
                // Toggle the heart icon and save to localStorage
                const isSaved = actionBtn.classList.contains("saved");
                console.log(holiday);

                if (!isSaved) {
                    const newHolidayEvent = {
                        id: Date.now(),
                        data: holiday,
                        savedAt: new Date().toISOString(),
                        type: 'holiday'
                    };
                    const existingPlans = JSON.parse(localStorage.getItem("WanderLast Plans")) || [];
                    existingPlans.push(newHolidayEvent);
                    localStorage.setItem("WanderLast Plans", JSON.stringify(existingPlans));
                    actionBtn.classList.add("saved");
                    actionBtn.innerHTML = `<i class="fa-solid fa-heart"></i>`;
                     
                }
                else {
                    const existingPlans = JSON.parse(localStorage.getItem("WanderLast Plans")) || [];
                    const updatedPlans = existingPlans.filter(plan => plan.type !== 'holiday' || plan.data.date !== holiday.date);
                    localStorage.setItem("WanderLast Plans", JSON.stringify(updatedPlans));
                    
                    actionBtn.classList.remove("saved");
                    actionBtn.innerHTML = `<i class="fa-regular fa-heart"></i>`;
                }
            });


        })
    })
