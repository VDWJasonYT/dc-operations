
const chart = document.getElementById("performanceChart");

new Chart(chart, {
    data: {
        labels: Array.from(
            { length: 24 },
            (_, hour) => `${String(hour).padStart(2, "0")}:00`
        ),
        datasets: [
            {
                type: "bar",
                label: "Power utilization",
                data: [
                    52, 54, 51, 48, 50, 55,
                    60, 64, 68, 72, 70, 65,
                    67, 71, 75, 73, 68, 65,
                    70, 74, 69, 66, 64, 68
                ],
                backgroundColor: "#5199dc",
                borderRadius: 3
            },
            {
                type: "line",
                label: "Cooling load",
                data: [
                    42, 44, 40, 43, 45, 48,
                    51, 55, 58, 62, 56, 54,
                    59, 63, 65, 60, 58, 55,
                    57, 62, 58, 53, 50, 54
                ],
                borderColor: "#65b99a",
                backgroundColor: "#65b99a",
                borderWidth: 2,
                tension: 0.4,
                pointRadius: 0
            }
        ]
    },
    options: {
        responsive: true,
        interaction: {
            mode: "index",
            intersect: false
        },
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            x: {
                ticks: {
                    color: "#96958e",
                    maxTicksLimit: 8
                },
                grid: {
                    display: false
                }
            },
            y: {
                min: 0,
                max: 100,
                ticks: {
                    color: "#96958e",
                    callback: value => `${value}%`
                },
                grid: {
                    color: "#36352f"
                }
            }
        }
    }
});
