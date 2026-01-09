function deleteBill(id) {
    const element = document.getElementById(id);
    if (element) {
        element.remove();
        alert("Bill deleted");
    }
}
