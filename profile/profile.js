document.addEventListener("DOMContentLoaded", async () => {

    /* ---------- Permission ---------- */
    if (typeof checkPermission === "function") {
        checkPermission("driver");
    }

    /* ---------- Load Components ---------- */
    if (typeof loadComponent === "function") {
        await loadComponent("#sidebar-container", "../../shared/components/sidebar/sidebar.html");
        await loadComponent("#navbar-container", "../../shared/components/navbar/navbar.html");
    }

    /* ---------- Get Driver Profile ---------- */
    let profile = {};

    try {
        if (typeof getCurrentUserProfile === "function") {
            profile = await getCurrentUserProfile();
        }
    } catch (err) {
        console.error(err);
    }

    /* ---------- Render Header ---------- */
    if (profile) {
        document.getElementById("driverName").textContent = profile.name || "Driver";
        document.getElementById("driverEmail").textContent = profile.email || "";

        document.getElementById("avatar").textContent =
            profile.name ? profile.name.charAt(0).toUpperCase() : "D";
    }

    /* ---------- Render Personal Info ---------- */
    document.getElementById("personalInfo").innerHTML = `
        <div class="info"><strong>Phone:</strong> ${profile.phone || "-"}</div>
        <div class="info"><strong>Role:</strong> Driver</div>
    `;

    /* ---------- Vehicle Info ---------- */
    document.getElementById("vehicleInfo").innerHTML = `
        <div class="info"><strong>Type:</strong> ${profile.vehicle_type || "-"}</div>
        <div class="info"><strong>Number:</strong> ${profile.vehicle_number || "-"}</div>
    `;

    /* ---------- Documents ---------- */
    document.getElementById("documentsContainer").innerHTML = `
        <div class="info">License: ${profile.license ? "Uploaded" : "Pending"}</div>
        <div class="info">RC: ${profile.rc ? "Uploaded" : "Pending"}</div>
        <div class="info">Insurance: ${profile.insurance ? "Uploaded" : "Pending"}</div>
    `;

    /* ---------- Performance ---------- */
    document.getElementById("performanceContainer").innerHTML = `
        <div class="info"><strong>Rating:</strong> ${profile.rating || "4.8"} ⭐</div>
        <div class="info"><strong>Total Deliveries:</strong> ${profile.deliveries || 0}</div>
    `;

    /* ---------- Availability Toggle ---------- */
    const toggle = document.getElementById("availabilityToggle");

    toggle?.addEventListener("change", (e) => {
        const status = e.target.checked;
        console.log("Driver availability:", status);

        // Hook for shared logic
        /*
        updateDriverAvailability(status)
        */
    });

    /* ---------- Logout ---------- */
    document.getElementById("logoutBtn").addEventListener("click", async () => {
        try {
            if (typeof logoutUser === "function") {
                await logoutUser();
            }

            window.location.href = "../../auth/login.html";

        } catch (err) {
            console.error(err);
        }
    });

});