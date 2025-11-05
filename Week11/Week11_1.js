// //sync
// console.log("first")
// console.log("second")
// console.log("last")
// //first -> second -> last

// //async
// console.log("first")
// setTimeout(() => console.log("second..."),5000 ) //setTimeout(function, delay)
// console.log("last")

// //first -> last -> second  เพราะมีการหน่วงเวลา จาก set Timeout

//Promise
function testPromise(hasProblem){
    return new Promise ((resolve,reject)=>{
        setTimeout(() => (hasProblem ? reject("Fail Working") : resolve("Fully Complete")),5000
        );
    })
}

//.then .catch
console.log("first")
testPromise(true)
.then((workingstatus) => {
    console.log(workingstatus)
    console.log("last")
})
.catch((errorMessage)=> {
    console.log(errorMessage)
})

//Async Await
console.log("first")
async function runWorking() {
    const workingStatus = await testPromise(true)
    console.log(workingStatus)
    console.log("last")
}
runWorking()

