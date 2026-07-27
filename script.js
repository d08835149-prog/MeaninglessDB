const SUPABASE_URL = "https://vsubmktoyddphclqshvv.supabase.co";
const SUPABASE_KEY = "sb_publishable_v_mk4bxsEnMa2WEy2wPjqg_R7OU7WwI";

const db = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


const button = document.getElementById("generateBtn");
const number = document.getElementById("number");
const count = document.getElementById("count");
const recentList = document.getElementById("recentList");

const statusText = document.getElementById("statusText");
const latestCard = document.getElementById("latestCard");
const formulaBox = document.getElementById("formulaBox");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const cpuText = document.getElementById("cpuText");
const memoryText = document.getElementById("memoryText");
const logBox = document.getElementById("logBox");

let total = 0;
let latestNumber = "-";
let recentNumbers = [];

let isGenerating = false;

count.textContent = "Loading...";
number.textContent = "-";
recentList.innerHTML = "<li>Loading archive...</li>";

loadArchive();

button.addEventListener("click", generateNumber);

function generateNumber() {
    if (isGenerating) {
        return;
    }

    isGenerating = true;

    button.disabled = true;
    button.textContent = "Generating...";

    latestCard.classList.add("processing");
    latestCard.classList.remove("complete");
    number.classList.add("processing-number");

    progressBar.style.width = "0%";
    progressText.textContent = "0%";
    logBox.innerHTML = "";

    let elapsed = 0;
    let progress = 0;
    let fake99Counter = 0;

    const totalDuration = 25000;
    const updateSpeed = 250;

    const formulas = [
        "Σ(x⁹) = probably something",
        "FFT(π) → meaningless spectrum",
        "Hash(Entropy) ⊕ Time",
        "e^(πi) + 1 = suspiciously zero",
        "det(A - λI) = unnecessary",
        "Quantum Noise × Recursive Compression",
        "∫₀∞ uselessness(x) dx = ∞",
        "R = floor(10¹² + entropy × 9 × 10¹²)",
        "P(n) = Σ(k² + 3k + 7) mod 97",
        "√(n² + 1) × π ÷ absolutely nothing",
        "Matrix[13][13] = beyond human concern",
        "Meaninglessness Index = NaN"
    ];

    const cpuValues = [
        "13%",
        "287%",
        "901%",
        "-43%",
        "∞%",
        "404%",
        "12.7%",
        "9999%",
        "NaN%",
        "0.0001%"
    ];

    const memoryValues = [
        "4 KB",
        "7.2 TB",
        "19 PB",
        "0 bytes",
        "∞ MB",
        "-32 GB",
        "404 RAM",
        "11.8 EB",
        "2 pixels",
        "Done."
    ];

    const interval = setInterval(() => {
        elapsed += updateSpeed;

        if (elapsed < 20000) {
            progress = Math.floor((elapsed / 20000) * 99);
        } else if (elapsed < 24500) {
            progress = 99;
            fake99Counter++;
        } else {
            progress = 100;
        }

        progressBar.style.width = `${progress}%`;
        progressText.textContent = `${progress}%`;

        number.textContent = createRandomNumber();

        formulaBox.textContent =
            formulas[Math.floor(Math.random() * formulas.length)];

        cpuText.textContent =
            cpuValues[Math.floor(Math.random() * cpuValues.length)];

        memoryText.textContent =
            memoryValues[Math.floor(Math.random() * memoryValues.length)];

        updateStatus(elapsed, fake99Counter);
        addRandomLog();

        if (elapsed >= totalDuration) {
            clearInterval(interval);
            finishGeneration();
        }
    }, updateSpeed);
}

function updateStatus(elapsed, fake99Counter) {
    if (elapsed < 2500) {
        statusText.textContent = "INITIALIZING ENTROPY ENGINE";
        button.textContent = "Generating...";
    } else if (elapsed < 5000) {
        statusText.textContent = "SCANNING PRIME DIMENSIONS";
        button.textContent = "Generating..";
    } else if (elapsed < 7500) {
        statusText.textContent = "BUILDING RECURSIVE MATRIX";
        button.textContent = "Still Generating...";
    } else if (elapsed < 10000) {
        statusText.textContent = "HASHING MEANINGLESSNESS";
        button.textContent = "Almost Ready...";
    } else if (elapsed < 12500) {
        statusText.textContent = "CROSS-REFERENCING PARALLEL UNIVERSES";
        button.textContent = "Almost Almost Ready...";
    } else if (elapsed < 15000) {
        statusText.textContent = "COMPRESSING NOTHING";
        button.textContent = "Almost Almost Almost Ready...";
    } else if (elapsed < 17500) {
        statusText.textContent = "UPLOADING NOTHING";
        button.textContent = "Still Almost Ready...";
    } else if (elapsed < 20000) {
        statusText.textContent = "DOWNLOADING NOTHING";
        button.textContent = "Finalizing...";
    } else if (elapsed < 24500) {
        statusText.textContent =
            `FINALIZING AT 99% (${fake99Counter})`;

        button.textContent = "99%...";

        if (fake99Counter % 4 === 0) {
            addLog("Progress remains at 99%. This is normal.");
        }
    } else {
        statusText.textContent = "APPLYING FINAL USELESSNESS";
        button.textContent = "Done?";
    }
}

function addRandomLog() {
    const messages = [
        "Loading archive...",
        "Checking integrity...",
        "Prime detected.",
        "Prime discarded.",
        "Prime restored.",
        "Compressing nothing...",
        "Uploading nothing...",
        "Downloading nothing...",
        "Checking numerical stability...",
        "Rebuilding unstable stable matrix...",
        "Connecting to unavailable universe...",
        "Universe responded with undefined.",
        "Calibrating entropy spoon...",
        "Counting backward from infinity...",
        "Validating absolutely nothing...",
        "Removing accidental meaning...",
        "Meaning detected. Deleting meaning...",
        "Checking if number already regrets existing...",
        "Synchronizing imaginary processors...",
        "Increasing CPU beyond legal limit...",
        "Requesting permission from mathematics...",
        "Mathematics declined.",
        "Continuing anyway...",
        "Recalculating previous recalculation..."
    ];

    const randomMessage =
        messages[Math.floor(Math.random() * messages.length)];

    addLog(randomMessage);
}

function addLog(message) {
    const logLine = document.createElement("p");
    const now = new Date();

    const time = now.toLocaleTimeString("en-GB", {
        hour12: false
    });

    logLine.textContent = `${time} ${message}`;

    logBox.appendChild(logLine);
    logBox.scrollTop = logBox.scrollHeight;

    if (logBox.children.length > 40) {
        logBox.removeChild(logBox.firstChild);
    }
}

async function finishGeneration() {
    const finalNumber = createRandomNumber();

    const { error } = await db
    .from("numbers")
    .insert([
        {
            number: finalNumber.toString()
        }
    ]);

if (error) {
    console.error("DB 저장 실패", error);
} else {
    console.log("DB 저장 완료");
}

await loadArchive();

    cpuText.textContent = "0%";
    memoryText.textContent = "Done.";

    statusText.textContent = "NUMBER PERMANENTLY ARCHIVED";
    formulaBox.textContent =
        `Archive ID #${total} successfully preserved for no reason.`;

    progressBar.style.width = "100%";
    progressText.textContent = "100%";

    addLog("Meaninglessness verified.");
    addLog("Permanent archive record created.");
    addLog("Success.");

    latestCard.classList.remove("processing");
    latestCard.classList.add("complete");

    number.classList.remove("processing-number");

    button.disabled = false;
    button.textContent = "🎲 Generate Number";

    isGenerating = false;
}

function createRandomNumber() {
    return Math.floor(
        1000000000000 +
        Math.random() * 9000000000000
    );
}

function showRecentNumbers() {
    recentList.innerHTML = "";

    if (recentNumbers.length === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.textContent = "No archived numbers yet.";
        recentList.appendChild(emptyItem);
        return;
    }

    recentNumbers.forEach((record) => {
        const listItem = document.createElement("li");

        const archiveId = document.createElement("span");
        archiveId.textContent = `#${record.id}`;

        const savedNumber = document.createElement("a");
        savedNumber.textContent = record.number;
        savedNumber.href = `number.html?id=${record.id}`;
        savedNumber.className = "number-link";

        const createdTime = document.createElement("small");
        createdTime.textContent =
            new Date(record.created_at).toLocaleString();

        listItem.appendChild(archiveId);
        listItem.appendChild(savedNumber);
        listItem.appendChild(createdTime);

        recentList.appendChild(listItem);
    });
}


async function testDatabaseConnection() {
    const { data, error } = await db
        .from("numbers")
        .select("*")
        .limit(1);

    if (error) {
        console.error("DB 연결 실패:", error);
        return;
    }

    console.log("DB 연결 성공:", data);
}

async function loadTotalNumbers() {
    const { count: totalCount, error } = await db
        .from("numbers")
        .select("*", {
            count: "exact",
            head: true
        });

    if (error) {
        console.error("전체 개수 불러오기 실패:", error);
        return;
    }

    total = totalCount || 0;
    count.textContent = total;
}

async function loadRecentNumbers() {
    const { data, error } = await db
        .from("numbers")
        .select("id, number, created_at")
        .order("created_at", {
            ascending: false
        })
        .limit(10);

    if (error) {
        console.error("최근 숫자 불러오기 실패:", error);
        return;
    }

    recentNumbers = data || [];

    if (recentNumbers.length > 0) {
        latestNumber = recentNumbers[0].number;
        number.textContent = latestNumber;
    } else {
        number.textContent = "-";
    }

    showRecentNumbers();
}

async function loadArchive() {
    await loadTotalNumbers();
    await loadRecentNumbers();

    console.log("DB 보관소 불러오기 완료");
}

testDatabaseConnection();