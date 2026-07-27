const SUPABASE_URL =
    "https://vsubmktoyddphclqshvv.supabase.co";
const SUPABASE_KEY =
    "sb_publishable_v_mk4bxsEnMa2WEy2wPjqg_R7OU7WwI";
const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const archiveList =
    document.getElementById("archiveList");

const archiveCount =
    document.getElementById("archiveCount");

const previousButton =
    document.getElementById("previousButton");

const nextButton =
    document.getElementById("nextButton");

const pageText =
    document.getElementById("pageText");

const recordsPerPage = 20;

let currentPage = 1;
let totalRecords = 0;
let totalPages = 1;

previousButton.addEventListener(
    "click",
    showPreviousPage
);

nextButton.addEventListener(
    "click",
    showNextPage
);

loadArchivePage();

async function loadArchivePage() {
    archiveList.innerHTML =
        "<p>Loading archive...</p>";

    const start =
        (currentPage - 1) * recordsPerPage;

    const end =
        start + recordsPerPage - 1;

    const { data, count, error } = await db
        .from("numbers")
        .select(
            "id, number, created_at",
            {
                count: "exact"
            }
        )
        .order("id", {
            ascending: false
        })
        .range(start, end);

    if (error) {
        console.error(
            "Archive loading failed:",
            error
        );

        archiveList.innerHTML =
            "<p>Archive could not be loaded.</p>";

        return;
    }

    totalRecords = count || 0;

    totalPages = Math.max(
        1,
        Math.ceil(
            totalRecords / recordsPerPage
        )
    );

    archiveCount.textContent =
        totalRecords.toLocaleString();

    pageText.textContent =
        `Page ${currentPage} of ${totalPages}`;

    previousButton.disabled =
        currentPage === 1;

    nextButton.disabled =
        currentPage >= totalPages;

    displayArchiveRecords(data || []);
}

function displayArchiveRecords(records) {
    archiveList.innerHTML = "";

    if (records.length === 0) {
        archiveList.innerHTML =
            "<p>No archived numbers found.</p>";

        return;
    }

    records.forEach((record) => {
        const archiveItem =
            document.createElement("a");

        archiveItem.className =
            "archive-item";

        archiveItem.href =
            `number.html?id=${record.id}`;

        const archiveId =
            document.createElement("span");

        archiveId.className =
            "archive-item-id";

        archiveId.textContent =
            `#${record.id}`;

        const archiveNumber =
            document.createElement("strong");

        archiveNumber.className =
            "archive-item-number";

        archiveNumber.textContent =
            record.number;

        const archiveDate =
            document.createElement("time");

        archiveDate.className =
            "archive-item-date";

        archiveDate.textContent =
            new Date(
                record.created_at
            ).toLocaleDateString(
                "en-CA",
                {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                }
            );

        archiveItem.appendChild(
            archiveId
        );

        archiveItem.appendChild(
            archiveNumber
        );

        archiveItem.appendChild(
            archiveDate
        );

        archiveList.appendChild(
            archiveItem
        );
    });
}

function showPreviousPage() {
    if (currentPage <= 1) {
        return;
    }

    currentPage--;

    loadArchivePage();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function showNextPage() {
    if (currentPage >= totalPages) {
        return;
    }

    currentPage++;

    loadArchivePage();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}