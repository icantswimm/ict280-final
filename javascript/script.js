const searchInput = document.getElementById("search");
const itemList = document.getElementById("item-list");
const items = itemList.getElementsByTagName("li");

searchInput.addEventListener("keyup", function() {
    const filter = searchInput.value.toLowerCase();

    for (let i = 0; i < items.length; i++) {
        const itemText = items[i].textContent.toLowerCase();

        if (itemText.indexOf(filter) > -1) {
            items[i].style.display = "";
        } else {
            items[i].style.display = "none";
        }
    }
});
