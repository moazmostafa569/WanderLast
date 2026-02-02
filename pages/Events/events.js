document.getElementById("current-datetime").innerHTML = localStorage.getItem("Time Header")
document.getElementById("events-selection-flag").setAttribute("src", `https://flagcdn.com/w40/${localStorage.getItem("Country Code")}.png`)
document.getElementById("events-selection-name").innerHTML = localStorage.getItem("Country Name")
document.getElementById("events-city").innerHTML = localStorage.getItem("City Name")
document.getElementById("plans-count").textContent = localStorage.getItem("WanderLast Plans") ? JSON.parse(localStorage.getItem("WanderLast Plans")).length : 0;

setInterval(() => {
  document.getElementById("loading-overlay").classList.add("hidden");
}, 1000);

if (localStorage.getItem("Country Name")) {
  document.getElementById("events-content").classList.remove("hidden")
}


fetch(`https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&city=${localStorage.getItem("City Name")}&fr=fr&size=20`)
  .then(res => res.json())
  .then(data => {
    let eventsContent = document.getElementById("events-content");
    eventsContent.innerHTML = "";

    // Check if the response has the expected structure
    if (data._embedded && data._embedded.events && data._embedded.events.length > 0) {
      // Create map of events by ID for easy lookup
      const eventsMap = {};
      data._embedded.events.forEach((event) => {
        eventsMap[event.id] = event;
      });

      data._embedded.events.forEach((event) => {
        let eventDate = new Date(event.dates.start.localDate).toLocaleDateString();
        const eventId = event.id;
        const isSaved = localStorage.getItem(`Event-${eventId}`) !== null;
        const heartClass = isSaved ? "fa-solid" : "fa-regular";

        const eventCard = document.createElement("div");
        eventCard.className = "event-card";

        const eventImageDiv = document.createElement("div");
        eventImageDiv.className = "event-card-image";

        const eventImg = document.createElement("img");
        eventImg.src = event.images[0].url;
        eventImg.alt = event.name;

        const categorySpan = document.createElement("span");
        categorySpan.className = "event-card-category";
        categorySpan.textContent = "Music";

        const saveBtn = document.createElement("button");
        saveBtn.className = `event-card-save ${isSaved ? 'saved' : ''}`;
        saveBtn.setAttribute("data-event-id", eventId);
        saveBtn.innerHTML = `<i class="${heartClass} fa-heart"></i>`;

        eventImageDiv.appendChild(eventImg);
        eventImageDiv.appendChild(categorySpan);
        eventImageDiv.appendChild(saveBtn);

        const eventBodyDiv = document.createElement("div");
        eventBodyDiv.className = "event-card-body";

        const eventTitle = document.createElement("h3");
        eventTitle.textContent = event.name;

        const eventInfoDiv = document.createElement("div");
        eventInfoDiv.className = "event-card-info";

        const dateInfo = document.createElement("div");
        dateInfo.innerHTML = `<i class="fa-regular fa-calendar"></i>${eventDate}`;

        const venueInfo = document.createElement("div");
        venueInfo.innerHTML = `<i class="fa-solid fa-location-dot"></i>${event._embedded.venues[0].name}`;

        eventInfoDiv.appendChild(dateInfo);
        eventInfoDiv.appendChild(venueInfo);

        const eventFooterDiv = document.createElement("div");
        eventFooterDiv.className = "event-card-footer";

        const btnEvent = document.createElement("button");
        btnEvent.className = "btn-event";
        btnEvent.innerHTML = '<i class="fa-regular fa-heart"></i> Save';

        const btnTicket = document.createElement("a");
        btnTicket.href = "#";
        btnTicket.className = "btn-buy-ticket";
        btnTicket.innerHTML = '<i class="fa-solid fa-ticket"></i> Buy Tickets';

        eventFooterDiv.appendChild(btnEvent);
        eventFooterDiv.appendChild(btnTicket);

        eventBodyDiv.appendChild(eventTitle);
        eventBodyDiv.appendChild(eventInfoDiv);
        eventBodyDiv.appendChild(eventFooterDiv);

        eventCard.appendChild(eventImageDiv);
        eventCard.appendChild(eventBodyDiv);
        eventsContent.appendChild(eventCard);
      });

      // Add event listeners to all save buttons
      const eventSaveButtons = document.getElementsByClassName("event-card-save");
      for (let i = 0; i < eventSaveButtons.length; i++) {
        eventSaveButtons[i].addEventListener("click", function () {
          const isSaved = this.classList.contains("saved");

          if (!isSaved) {
            const newEvent = {
              id: Date.now(),
              data: eventsMap[this.getAttribute("data-event-id")],
              savedAt: new Date().toISOString(),
              type: 'event'
            };
            const existingPlans = JSON.parse(localStorage.getItem("WanderLast Plans")) || [];
            existingPlans.push(newEvent);
            localStorage.setItem("WanderLast Plans", JSON.stringify(existingPlans));
            this.classList.add("saved");
            this.innerHTML = `<i class="fa-solid fa-heart"></i>`;
          }
          else {
            const existingPlans = JSON.parse(localStorage.getItem("WanderLast Plans")) || [];
            const updatedPlans = existingPlans.filter(plan => plan.type !== 'event' || plan.data.id !== eventsMap[this.getAttribute("data-event-id")].id);
            localStorage.setItem("WanderLast Plans", JSON.stringify(updatedPlans));
            this.classList.remove("saved");
            this.innerHTML = `<i class="fa-regular fa-heart"></i>`;
          }
        });
      }
    }
  })