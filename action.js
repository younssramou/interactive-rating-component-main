const button = document.getElementById("submit")
let reviewnumber = null;
button.addEventListener("click", rating)
function save(num, button) {
    reviewnumber = num;
    document.querySelectorAll('.rating button').forEach(btn => {
        btn.style.backgroundColor = "";

    })
    button.style.backgroundColor = "gold";
}

function rating() {
    if (reviewnumber !== null) {
        document.getElementById('card').style.display = "none";
        document.getElementById('review').style.display = "flex";
        document.getElementById("number").innerHTML = "&nbsp;" + reviewnumber + "&nbsp;";
        console, console.log(reviewnumber);

    }
    else {
        alert('click a number first')
    }
}