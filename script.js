function calculateBill() {

    let units = Number(document.getElementById("units").value);

    if (units < 0 || isNaN(units)) {
        document.getElementById("result").innerHTML =
            "Please enter a valid number of units.";
        return;
    }

    let bill = 0;

    // Electricity tariff calculation
    if (units <= 100) {
        bill = units * 1.50;
    }
    else if (units <= 200) {
        bill = (100 * 1.50) +
               ((units - 100) * 2.50);
    }
    else if (units <= 300) {
        bill = (100 * 1.50) +
               (100 * 2.50) +
               ((units - 200) * 4.00);
    }
    else {
        bill = (100 * 1.50) +
               (100 * 2.50) +
               (100 * 4.00) +
               ((units - 300) * 6.00);
    }

    document.getElementById("result").innerHTML = `
        <strong>Electricity Bill</strong><br>
        Units Consumed: ${units}<br>
        Total Bill: ₹${bill.toFixed(2)}
    `;
}