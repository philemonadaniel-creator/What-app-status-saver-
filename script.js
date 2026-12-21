
const mediaInput = document.getElementById("mediaInput");
const gallery = document.getElementById("gallery");

mediaInput.addEventListener("change", function () {

    gallery.innerHTML = "";

    const files = Array.from(mediaInput.files);

    if (files.length === 0) {
        gallery.innerHTML =
            '<p class="empty">No media selected yet.</p>';
        return;
    }

    files.forEach(function (file) {

        const url = URL.createObjectURL(file);

        const card = document.createElement("div");
        card.className = "media-card";

        let preview;

        if (file.type.startsWith("image/")) {
            preview = document.createElement("img");
        } else if (file.type.startsWith("video/")) {
            preview = document.createElement("video");
            preview.controls = true;
        } else {
            return;
        }

        preview.src = url;

        const download = document.createElement("a");
        download.href = url;
        download.download = file.name;
        download.textContent = "⬇ Download";
        download.className = "download-btn";

        card.appendChild(preview);
        card.appendChild(download);

        gallery.appendChild(card);
    });
});
