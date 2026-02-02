// Set current datetime in header
document.getElementById("current-datetime").innerHTML = localStorage.getItem("Time Header");

// Get DOM elements
const plansContent = document.getElementById("plans-content");
const emptyState = document.getElementById("empty-state");

// Load and display plans from localStorage
function displayPlans() {
  // Get plans from localStorage
  const plansData = localStorage.getItem("WanderLast Plans");
  const plans = plansData ? JSON.parse(plansData) : [];

  // Clear previous content
  plansContent.innerHTML = "";

  // Check if there are plans to display
  if (plans.length === 0) {
    plansContent.appendChild(emptyState.cloneNode(true));
    return;
  }

  // Display each plan as a card
  plans.forEach((plan) => {
    const planCard = createPlanCard(plan);
    plansContent.appendChild(planCard);
  });
}

// Create a plan card based on plan type
function createPlanCard(plan) {
  const planCard = document.createElement("div");
  planCard.className = "plan-card";
  planCard.id = `plan-${plan.id}`;

  let typeLabel = "";
  let typeClass = "";
  let details = "";
  let title = "";

  if (plan.type === "holiday") {
    typeLabel = "Holiday";
    typeClass = "holiday";
    title = plan.data.localName || plan.data.name || "Holiday";
    details = `
      <div><i class="fa-regular fa-calendar"></i> ${new Date(plan.data.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
      <div><i class="fa-solid fa-circle-info"></i> ${plan.data.name || "Holiday"}</div>
    `;
  } else if (plan.type === "LongWeek") {
    typeLabel = "Long Weekend";
    typeClass = "longweekend";
    title = `Long Weekend #${plan.data.dayCount} Days`;
    details = `
      <div><i class="fa-regular fa-calendar"></i> ${new Date(plan.data.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${new Date(plan.data.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
      <div><i class="fa-solid fa-circle-info"></i> ${plan.data.needBridgeDay ? 'Bridge day needed' : 'No extra days off needed'}</div>
    `;
  } else if (plan.type === "event") {
    typeLabel = "Event";
    typeClass = "event";
    title = plan.data.name || "Event";
    const eventDate = plan.data.dates?.start?.localDate ? new Date(plan.data.dates.start.localDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : "Date TBA";
    details = `
      <div><i class="fa-regular fa-calendar"></i> ${eventDate}</div>
      <div><i class="fa-solid fa-location-dot"></i> ${plan.data._embedded?.venues?.[0]?.city?.name || plan.data._embedded?.venues?.[0]?.name || "Location TBA"}</div>
    `;
  }

  planCard.innerHTML = `
    <span class="plan-card-type ${typeClass}">${typeLabel}</span>
    <div class="plan-card-content">
      <h4>${title}</h4>
      <div class="plan-card-details">
        ${details}
        <div class="plan-card-actions">
          <button class="btn-plan-remove" onclick="removePlan(${plan.id})">
            <i class="fa-solid fa-trash"></i> Remove
          </button>
        </div>
      </div>
    </div>
  `;

  return planCard;
}

// Remove a plan from localStorage
function removePlan(planId) {
  const plansData = localStorage.getItem("WanderLast Plans");
  const plans = plansData ? JSON.parse(plansData) : [];

  // Filter out the plan with the given ID
  const updatedPlans = plans.filter((plan) => plan.id !== planId);

  // Update localStorage
  localStorage.setItem("WanderLast Plans", JSON.stringify(updatedPlans));

  // Remove the card from DOM with animation
  const planElement = document.getElementById(`plan-${planId}`);
  if (planElement) {
    planElement.remove();
  }

  // Refresh display to show empty state if needed
  displayPlans();
}

// Display plans on page load
displayPlans();

document.getElementById("clear-all-plans-btn").addEventListener("click", function () {
  // Clear all plans from localStorage only
  localStorage.removeItem("WanderLast Plans");
  // Refresh display
  displayPlans();
  document.getElementById("filter-holiday-count").textContent = "0";
  document.getElementById("filter-lw-count").textContent = "0";
  document.getElementById("filter-event-count").textContent = "0";
  document.getElementById("filter-all-count").textContent = "0";
  document.getElementById("plans-count").textContent = "0";

});

document.getElementById("plans-count").textContent = localStorage.getItem("WanderLast Plans") ? JSON.parse(localStorage.getItem("WanderLast Plans")).length : 0;
document.getElementById("filter-all-count").textContent = localStorage.getItem("WanderLast Plans") ? JSON.parse(localStorage.getItem("WanderLast Plans")).length : 0;

document.getElementById("filter-holiday-count").textContent = localStorage.getItem("WanderLast Plans") ? JSON.parse(localStorage.getItem("WanderLast Plans")).filter(plan => plan.type === 'holiday').length : 0;
document.getElementById("filter-lw-count").textContent = localStorage.getItem("WanderLast Plans") ? JSON.parse(localStorage.getItem("WanderLast Plans")).filter(plan => plan.type === 'LongWeek').length : 0;
document.getElementById("filter-event-count").textContent = localStorage.getItem("WanderLast Plans") ? JSON.parse(localStorage.getItem("WanderLast Plans")).filter(plan => plan.type === 'event').length : 0;
document.getElementById("holidayPlans").addEventListener("click", function() {
  // show holidays plans only
  document.getElementById("holidayPlans").classList.add("active");
  document.getElementById("allPlans").classList.remove("active");
  document.getElementById("longWeekendPlans").classList.remove("active");
  document.getElementById("eventPlans").classList.remove("active");

  const allPlans = document.querySelectorAll(".plan-card");
  allPlans.forEach(plan => {
    if (plan.querySelector(".plan-card-type").classList.contains("holiday")) {
      plan.style.display = "block";
    } else {
      plan.style.display = "none";
    }
})
});
document.getElementById("longWeekendPlans").addEventListener("click", function() {
  // show long weekend plans only 
  document.getElementById("longWeekendPlans").classList.add("active");
  document.getElementById("allPlans").classList.remove("active");
  document.getElementById("holidayPlans").classList.remove("active");
  document.getElementById("eventPlans").classList.remove("active");
  const allPlans = document.querySelectorAll(".plan-card");
  allPlans.forEach(plan => {
    if (plan.querySelector(".plan-card-type").classList.contains("longweekend")) {  
      plan.style.display = "block";
    } else {
      plan.style.display = "none";
    }
})
});
document.getElementById("eventPlans").addEventListener("click", function() {
  // show event plans only
  document.getElementById("eventPlans").classList.add("active");
  document.getElementById("allPlans").classList.remove("active");
  document.getElementById("longWeekendPlans").classList.remove("active");
  document.getElementById("holidayPlans").classList.remove("active");
  const allPlans = document.querySelectorAll(".plan-card");
  allPlans.forEach(plan => {
    if (plan.querySelector(".plan-card-type").classList.contains("event")) {
      plan.style.display = "block";
    } else {
      plan.style.display = "none";
    }
});
} );
document.getElementById("allPlans").addEventListener("click", function() {
  // show all plans
  document.getElementById("allPlans").classList.add("active");
  document.getElementById("eventPlans").classList.remove("active");
  document.getElementById("longWeekendPlans").classList.remove("active");
  const allPlans = document.querySelectorAll(".plan-card");
  allPlans.forEach(plan => {
      plan.style.display = "block";
});
} );
// Hide loading overlay
setInterval(() => {
  document.getElementById("loading-overlay").classList.add("hidden");
}, 1000);

