renderLayout("contact");

const enquiryForm = document.getElementById("enquiryForm");

enquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(enquiryForm);
    const name = String(fd.get("name")).trim();
    const phone = String(fd.get("phone") || "").trim();
    const message = String(fd.get("message")).trim();

    const lines = [
        `Hi ${STORE.name}, my name is ${name}.`,
        message,
        phone ? `You can reach me on ${phone}.` : "",
    ].filter(Boolean);

    const url = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(lines.join("\n\n"))}`;
    window.open(url, "_blank", "noopener");
    toast("Opening WhatsApp with your message…", "success");
    enquiryForm.reset();
});
