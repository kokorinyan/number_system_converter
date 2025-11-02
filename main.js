

function convert(){

    const raw_number = document.getElementById("field1").value  // getting number from input
    const from_system_value = document.getElementById("select1").value // getting value from select1
    const to_system_value = document.getElementById("select2").value // getting value from select2
    const result = document.getElementById("result_text") // getting text element from html file to change it in future

    let decimal = 0
    const digits = "0123456789ABCDEF" //digits up to hexadecimal system

    // loop to get decimal nubmer from any other system
    for (let i = 0; i < raw_number.length; i++) {
        const digit_value = digits.indexOf(raw_number[i]) //gets us index of digit, A = 10 etc.
        decimal = decimal * from_system_value + digit_value // formula to convert from any system to decimal
    }

    // in case if number from input is zero
    if (decimal === 0) {
        result.textContent = '0'
        return
    }

    let final_number = "" // final_number will be string not a number
    let temp = decimal // unnecessary here, used to save our decimal just in case

    // loop to convert decimal number to any system. When our decimal number is zero function stops
    while (temp > 0) {
        let remainder = temp % to_system_value // getting a remainder

        // digits[remainder] converts our remainder to a str symbol from remainder
        // and it doesnt sum with each other as a number but sums as strings
        final_number = digits[remainder] + final_number
        temp = Math.floor(temp / to_system_value) // dividing so it would be an integer
    }

    result.textContent = final_number // changing value of text to our result, so user can see it

}