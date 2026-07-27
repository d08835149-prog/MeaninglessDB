const SUPABASE_URL =
    "https://vsubmktoyddphclqshvv.supabase.co";
const SUPABASE_KEY =
    "sb_publishable_v_mk4bxsEnMa2WEy2wPjqg_R7OU7WwI";
const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const detailNumber =
    document.getElementById("detailNumber");
const detailId =
    document.getElementById("detailId");
const detailDate =
    document.getElementById("detailDate");
const detailStatus =
    document.getElementById("detailStatus");
const parameters =
    new URLSearchParams(window.location.search);
const archiveId = parameters.get("id");

loadNumberDetail();

async function loadNumberDetail() {
    if (!archiveId) {
        showNotFound();
        return;
    }

    const { data, error } = await db
        .from("numbers")
        .select("id, number, created_at")
        .eq("id", archiveId)
        .single();

    if (error || !data) {
        console.error("Number detail error:", error);
        showNotFound();
        return;
    }

    detailNumber.textContent = data.number;
    detailId.textContent = `#${data.id}`;

    detailDate.textContent =
        new Date(data.created_at).toLocaleString(
            "en-CA",
            {
                dateStyle: "long",
                timeStyle: "medium"
            }
        );

    detailStatus.textContent =
        "Permanently Archived";
}

function showNotFound() {
    detailNumber.textContent = "Number Not Found";
    detailId.textContent = "-";
    detailDate.textContent = "-";
    detailStatus.textContent = "No archive record exists";
}