/**
 * Checks if a given number is prime.
 * 
 * @param {number} n - The number to check.
 * @returns {boolean} True if the number is prime, false otherwise.
 */
function isPrime(n) {
    // type code here
     if (num <= 1) return false;
    for(let i=2;i<num;i++){
        if(num % i=== 0){
            return false;
        }
    }
    return true;
}
if (isPrime(n)) {
    console.log("Prime Number");
}else{
    console.log("Not Prime Number");
}
module.exports = isPrime;
