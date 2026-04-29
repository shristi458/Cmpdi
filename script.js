function showForm(id) {
    document.querySelectorAll(".form-section").forEach(f => {
        f.style.display = "none";
    });
    document.getElementById(id).style.display = "block";
}

function logout() {
    alert("Signed Out");
}

/* TEXT ONLY */
document.querySelectorAll(".alpha").forEach(i=>{
    i.addEventListener("input",()=>{
        i.value=i.value.replace(/[^a-zA-Z ]/g,"");
    });
});

/* NUMBER ONLY */
document.querySelectorAll(".number").forEach(i=>{
    i.addEventListener("input",()=>{
        i.value=i.value.replace(/[^0-9]/g,"");
    });
});

/* MOBILE 10 DIGIT */
document.querySelectorAll(".mobile").forEach(i=>{
    i.addEventListener("input",()=>{
        i.value=i.value.replace(/[^0-9]/g,"").slice(0,10);
    });
});

/* 🔥 EMAIL STRICT (NO WRONG FORMAT TYPING) */
document.querySelectorAll(".email").forEach(input => {

    input.addEventListener("keypress", function(e) {
        let char = String.fromCharCode(e.which);

        // only valid email characters allowed
        if (!/[a-zA-Z0-9@._]/.test(char)) {
            e.preventDefault();
            return;
        }

        let value = this.value + char;

        // ❌ block multiple @
        if ((value.match(/@/g) || []).length > 1) {
            e.preventDefault();
        }
    });

    input.addEventListener("input", function() {
        // clean गलत input
        this.value = this.value.replace(/[^a-zA-Z0-9@._]/g,"");

        // ❌ @ start में नहीं
        if (this.value.startsWith("@")) {
            this.value = this.value.substring(1);
        }
    });

    input.addEventListener("paste", function(e) {
        let data = (e.clipboardData || window.clipboardData).getData("text");

        // ❌ wrong paste block
        if (!/^[a-zA-Z0-9@._]+$/.test(data)) {
            e.preventDefault();
        }
    });

});