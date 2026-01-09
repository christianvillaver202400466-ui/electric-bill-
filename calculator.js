function calculateBill() {
    let month = document.getElementById("month").value;
    let kwh = parseFloat(document.getElementById("kwh").value);
    let rate = parseFloat(document.getElementById("rate").value);

    if (!month || isNaN(kwh) || isNaN(rate)) {
        document.getElementById("result").innerHTML = "Please enter valid values!";
        return;
    }

    let total = kwh * rate;

    document.getElementById("result").innerHTML =
        `Bill for <b>${month}</b>: $${total.toFixed(2)}`;
}
