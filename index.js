const getButton1 = document.getElementById("getButton1");
const getButton2 = document.getElementById("getButton2");
const getButton3 = document.getElementById("getButton3");
const getButton4 = document.getElementById("getButton4");



const textFormatter = document.getElementById("textFormatter");

getButton1.addEventListener("click", () => {

    const storeValue = textFormatter.value;





    textFormatter.value = storeValue.toUpperCase();


});






getButton2.addEventListener("click", () => {

    const storeValue = textFormatter.value;

    textFormatter.value = storeValue.toLowerCase();


});

getButton3.addEventListener("click", () => {

    const storeValue = textFormatter.value;

    textFormatter.value = storeValue.toLowerCase()
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");



});


getButton4.addEventListener("click", () => {
    textFormatter.value = "";
});