document.addEventListener("DOMContentLoaded", async () => {

    /* ---------------- Permission Check ---------------- */
    if (typeof checkPermission === "function") {
        checkPermission("driver");
    }

    /* ---------------- Load Shared Components ---------------- */
    if (typeof loadComponent === "function") {
        await loadComponent(
            "#sidebar-container",
            "../../shared/components/sidebar/sidebar.html"
        );

        await loadComponent(
            "#navbar-container",
            "../../shared/components/navbar/navbar.html"
        );
    }

    /* ---------------- Fetch Active Navigation Order ---------------- */
    let activeOrder = null;

    try {
        if (typeof getDriverActiveOrder === "function") {
            activeOrder = await getDriverActiveOrder();
        }
    } catch (error) {
        console.error("Failed to fetch active order:", error);
    }

    /* ---------------- Render Dynamic Order Data ---------------- */
    if (activeOrder) {
        document.getElementById("pickupAddress").textContent =
            activeOrder.pickup_address || "Pickup Not Available";

        document.getElementById("dropAddress").textContent =
            activeOrder.drop_address || "Drop Not Available";

        document.getElementById("tripDistance").textContent =
            activeOrder.distance || "-- KM";

        document.getElementById("tripEta").textContent =
            activeOrder.eta || "-- Min";
    }

    /* ---------------- Workflow Buttons ---------------- */

    const arrivedPickupBtn = document.getElementById("arrivedPickupBtn");
    const pickupConfirmedBtn = document.getElementById("pickupConfirmedBtn");
    const supportBtn = document.getElementById("supportBtn");

    arrivedPickupBtn?.addEventListener("click", async () => {
        try {
            if (typeof updateOrderStatus === "function" && activeOrder) {
                await updateOrderStatus(activeOrder.id, "arrived_pickup");
            }

            alert("Pickup location reached successfully.");
        } catch (err) {
            console.error(err);
        }
    });

    pickupConfirmedBtn?.addEventListener("click", async () => {
        try {
            if (typeof updateOrderStatus === "function" && activeOrder) {
                await updateOrderStatus(activeOrder.id, "picked_up");
            }

            window.location.href =
                "../track-order/track-order.html";
        } catch (err) {
            console.error(err);
        }
    });

    supportBtn?.addEventListener("click", () => {
        alert("Emergency support has been notified.");
    });

});