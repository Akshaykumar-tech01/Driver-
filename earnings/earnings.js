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

    /* ---------- Fetch Earnings Data ---------- */
    let earningsData = {};

    try {
        if (typeof getDriverEarnings === "function") {
            earningsData = await getDriverEarnings();
        }
    } catch (err) {
        console.error(err);
    }

    /* ---------- Render Stats ---------- */
    function renderStats(data) {
        const container = document.getElementById("statsContainer");

        container.innerHTML = `
            <div class="stat-card">
                <h3>₹${data.today || 0}</h3>
                <span>Today</span>
            </div>

            <div class="stat-card">
                <h3>₹${data.week || 0}</h3>
                <span>This Week</span>
            </div>

            <div class="stat-card">
                <h3>₹${data.month || 0}</h3>
                <span>This Month</span>
            </div>

            <div class="stat-card">
                <h3>₹${data.incentives || 0}</h3>
                <span>Incentives</span>
            </div>
        `;
    }

    /* ---------- Simple Chart Renderer ---------- */
    function drawChart(canvasId, values) {
        const canvas = document.getElementById(canvasId);
        const ctx = canvas.getContext("2d");

        const width = canvas.width = canvas.offsetWidth;
        const height = canvas.height = canvas.offsetHeight;

        const max = Math.max(...values, 10);

        const barWidth = width / values.length;

        ctx.clearRect(0, 0, width, height);

        values.forEach((val, i) => {
            const barHeight = (val / max) * (height - 20);

            ctx.fillStyle = "#2e7d32";
            ctx.fillRect(
                i * barWidth + 10,
                height - barHeight,
                barWidth - 20,
                barHeight
            );
        });
    }

    /* ---------- Render Payout ---------- */
    function renderPayout(list) {
        const container = document.getElementById("payoutContainer");

        if (!list || list.length === 0) {
            container.innerHTML = "<p>No payout data</p>";
            return;
        }

        container.innerHTML = list.map(p => `
            <div class="payout-row">
                <span>${p.date}</span>
                <span>₹${p.amount}</span>
                <span>${p.status}</span>
            </div>
        `).join("");
    }

    /* ---------- Init ---------- */
    renderStats(earningsData);

    drawChart("weeklyChart", earningsData.weekly || [10,20,30,25,40,35,50]);
    drawChart("monthlyChart", earningsData.monthly || [100,200,150,300,250]);

    renderPayout(earningsData.payouts || []);

});