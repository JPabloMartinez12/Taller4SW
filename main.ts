import { Serie } from "./serie.js";
import { series } from "./data.js";

function renderSeriesInTable(seriesList: Serie[]): void {
    const tbody = document.getElementById("series-tbody") as HTMLTableSectionElement;
    tbody.innerHTML = "";

    seriesList.forEach((serie: Serie) => {
        const tr = document.createElement("tr");
        tr.style.cursor = "pointer";
        tr.innerHTML = `
            <td>${serie.id}</td>
            <td>${serie.name}</td>
            <td>${serie.channel}</td>
            <td>${serie.seasons}</td>
        `;
        tr.addEventListener("click", () => {
            renderSerieCard(serie);
            document.querySelectorAll("#series-tbody tr").forEach(row => row.classList.remove("table-active"));
            tr.classList.add("table-active");
        });
        tbody.appendChild(tr);
    });
}

function calculateAverageSeasons(seriesList: Serie[]): number {
    let total: number = 0;
    for (let i = 0; i < seriesList.length; i++) {
        total += seriesList[i].seasons;
    }
    return total / seriesList.length;
}

function renderSerieCard(serie: Serie): void {
    const cardZone = document.getElementById("card-zone") as HTMLDivElement;
    cardZone.innerHTML = `
        <div class="card shadow">
            <img src="${serie.poster}" class="card-img-top" alt="Poster de ${serie.name}" style="object-fit: cover; max-height: 300px;">
            <div class="card-body">
                <h5 class="card-title">${serie.name}</h5>
                <h6 class="card-subtitle mb-2 text-muted">${serie.channel} · ${serie.seasons} temporadas</h6>
                <p class="card-text">${serie.description}</p>
                <a href="${serie.webpage}" target="_blank" class="btn btn-primary">Ver página oficial</a>
            </div>
        </div>
    `;
}

renderSeriesInTable(series);

const avg: number = calculateAverageSeasons(series);
const avgElement = document.getElementById("seasons-average") as HTMLParagraphElement;
if (avgElement) {
    avgElement.textContent = `Seasons average: ${avg.toFixed(2)}`;
}