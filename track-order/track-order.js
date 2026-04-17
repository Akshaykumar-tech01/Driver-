document.addEventListener("DOMContentLoaded", async () => {

    /* -------- Permission -------- */
    if (typeof checkPermission === "function") {
        checkPermission("driver");
    }

    /* -------- Load Components -------- */
    if (typeof loadComponent === "function") {
        await loadComponent("#sidebar-container", "../../shared/components/sidebar/sidebar.html");
        await loadComponent("#navbar-container", "../../shared/components/navbar/navbar.html");
    }

    /* -------- Get Active Order -------- */
    let order = null;

    try {
        if (typeof getDriverActiveOrder === "function") {
            order = await getDriverActiveOrder();
        }
    } catch (err) {
        console.error(err);
    }

    if (!order) return;

    /* -------- Timeline -------- */
    const steps = [
        "Assigned",
        "Accepted",
        "Reached Pickup",
        "Picked Up",
        "Out for Delivery",
        "Delivered"
    ];

    const timelineContainer = document.getElementById("timelineContainer");

    function renderTimeline(statusIndex = 0) {
        timelineContainer.innerHTML = "";

        steps.forEach((step, index) => {
            const div = document.createElement("div");
            div.className = "timeline-step";

            div.innerHTML = `
                <div class="dot ${index <= statusIndex ? "completed" : "pending"}"></div>
                <span>${step}</span>
            `;

            timelineContainer.appendChild(div);
        });
    }

    /* -------- Order Info -------- */
    function renderOrderInfo(o) {
        document.getElementById("orderInfoContainer").innerHTML = `
            <div class="info"><strong>ID:</strong> ${o.id}</div>
            <div class="info"><strong>Items:</strong> ${o.items || "-"}</div>
            <div class="info"><strong>Weight:</strong> ${o.weight || "-"}</div>
        `;
    }

    /* -------- Customer -------- */
    function renderCustomer(o) {
        document.getElementById("customerInfoContainer").innerHTML = `
            <div class="info"><strong>Name:</strong> ${o.customer_name}</div>
            <div class="info"><strong>Phone:</strong> ${o.customer_phone}</div>
        `;
    }

    /* -------- Initial Render -------- */
    renderTimeline(order.status_index || 2);
    renderOrderInfo(order);
    renderCustomer(order);

    /* -------- Confirm Delivery -------- */
    document.getElementById("confirmBtn").addEventListener("click", async () => {

        const otp = document.getElementById("otpInput").value;

        if (!otp) {
            alert("Enter OTP");
            return;
        }

        try {

            if (typeof verifyDeliveryOTP === "function") {
                const valid = await verifyDeliveryOTP(order.id, otp);
                if (!valid) {
                    alert("Invalid OTP");
                    return;
                }
            }

            if (typeof updateOrderStatus === "function") {
                await updateOrderStatus(order.id, "delivered");
            }

            alert("Delivery Completed");

            window.location.href = "../earnings/earnings.html";

        } catch (err) {
            console.error(err);
        }

    });

});