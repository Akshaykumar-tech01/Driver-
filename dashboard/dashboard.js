document.addEventListener("DOMContentLoaded", async () => {

    // Permission Check
    if (typeof checkPermission === "function") {
        checkPermission("driver");
    }

    // Load Shared Components
    if (typeof loadComponent === "function") {
        await loadComponent("#sidebar-container", "../../shared/components/sidebar/sidebar.html");
        await loadComponent("#navbar-container", "../../shared/components/navbar/navbar.html");
    }

    // Navigation Button
    const startNavigationBtn = document.getElementById("startNavigationBtn");
    startNavigationBtn?.addEventListener("click", () => {
        window.location.href = "../navigation/navigation.html";
    });

    // Track Order Button
    const trackOrderBtn = document.getElementById("trackOrderBtn");
    trackOrderBtn?.addEventListener("click", () => {
        window.location.href = "../track-order/track-order.html";
    });

    // Online/Offline Toggle
    const availabilityToggle = document.getElementById("availabilityToggle");

    availabilityToggle?.addEventListener("change", (e) => {
        const isOnline = e.target.checked;

        console.log("Driver Availability:", isOnline ? "Online" : "Offline");

        // Future Supabase Integration Hook
        /*
        updateDriverAvailability(isOnline);
        */
    });

});

// stdhvtrhtyvjyt
function goToEarnings() {
    window.location.href = "../earnings/earnings.html";
}

function goToProfile() {
    window.location.href = "../profile/profile.html";
}