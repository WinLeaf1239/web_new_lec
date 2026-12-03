// Promise

// pending
// fulfilled
// rejected

let promise = new Promise((resolve, reject) => {
    setTimeout(()=> {
        resolve('Data get')
    }, 1000)
})

// then() catch() finally()

promise
.then((result) => {
    console.log(result)
})
.catch((error)=>{
    console.log(error)
})
.finally(()=>{
    console.log(end)
})

fetch('URL')
    .then(responce => responce.json())
    .then(result => {
        return result
    })
    .catch(error => {
        return error
    })
    .finally(() => {
        return 'completed'
    })


function data(){
    let promise = new Promise((resolve, reject) => {
        setTimeout(()=> {
            resolve('Data get')
        }, 1000)
        setTimeout(()=> {
            reject('Fail')
        }, 1000)
    })
    return promise
}

async function showData(){
    let result = await data();
    return result
}
showData()

// try catch

async function showData(){
    try {
        let result = await data();
        return result
    }
    catch(error) {
        return error
    }
}
showData()


async function getProduct(){
    try {
        let responce = await fetch('/products/1')

        let product = await responce.json();

        return product

    }
    catch(error){
        return error
    }
}

getProduct()


// CORS, localStorage