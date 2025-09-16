const lamp = document.getElementById("lamp");
const onButton = document.getElementById("onButton");
const offButton = document.getElementById("offButton");

onButton.addEventListener("click", () => {
    lamp.classList.add("on");
});

offButton.addEventListener("click", () => {
    lamp.classList.remove("on");
});
