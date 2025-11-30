// Week 12 - Dynamic DOM & Function Advanced

// ==================
// แบบฝึกหัดในคลาส
// ==================

// Exercise 1: getFreqOfWords - นับความถี่คำในประโยค
function getFreqOfWords(sentence) {
    if (sentence === null || sentence === undefined) {
        return undefined
    }
    
    const words = sentence.toLowerCase().split(' ')
    const freq = {}
    
    for (let word of words) {
        if (freq[word]) {
            freq[word]++
        } else {
            freq[word] = 1
        }
    }
    
    return freq
}

console.log(getFreqOfWords('Today is present and present is your gift'))
// { today: 1, is: 2, present: 2, and: 1, your: 1, gift: 1 }

console.log(getFreqOfWords('Do you best just do it'))
// { do: 2, you: 1, best: 1, just: 1, it: 1 }

console.log(getFreqOfWords(null)) // undefined
console.log(getFreqOfWords(undefined)) // undefined


// วิธีอื่น - ใช้ reduce
function getFreqOfWords2(sentence) {
    if (!sentence) return undefined
    const words = sentence.toLowerCase().split(' ')
    return words.reduce((acc, cur) => {
        acc[cur] = (acc[cur] || 0) + 1
        return acc
    }, {})
}


// Exercise 2: Function as Parameter
function doSomethingWithNumber(number, func) {
    return func(number)
}

function square(x) {
    return x * x
}

function double(x) {
    return x * 2
}

console.log(doSomethingWithNumber(5, square)) // 25
console.log(doSomethingWithNumber(5, double)) // 10


// ตัวอย่างอื่น
function calculate(a, b, operation) {
    return operation(a, b)
}

function add(x, y) {
    return x + y
}

function multiply(x, y) {
    return x * y
}

console.log(calculate(4, 2, add)) // 6
console.log(calculate(4, 2, multiply)) // 8


// Exercise 3: Rest Parameters (...args)
// รับ parameter ไม่จำกัดจำนวน
function sum(...numbers) {
    let result = 0
    for (let num of numbers) {
        result += num
    }
    return result
}

console.log(sum()) // 0
console.log(sum(1)) // 1
console.log(sum(1, 2)) // 3
console.log(sum(1, 2, 3)) // 6
console.log(sum(1, 2, 3, 5)) // 11


// ใช้ arguments object (วิธีเก่า)
function sumOld() {
    let result = 0
    for (let i = 0; i < arguments.length; i++) {
        result += arguments[i]
    }
    return result
}


// ใช้ reduce
function sumReduce(...nums) {
    return nums.reduce((acc, cur) => acc + cur, 0)
}


// Dynamic DOM Manipulation

// ตัวอย่างข้อมูล (จริงๆจะมาจาก API)
const products = [
    { id: 1, name: "Product 1", price: 100 },
    { id: 2, name: "Product 2", price: 200 },
    { id: 3, name: "Product 3", price: 300 }
]


// สร้าง Element พื้นฐาน
const div = document.createElement('div')
div.className = 'card'
div.id = 'card-1'
div.textContent = 'Product 1'
document.body.appendChild(div)


// สร้าง Card สมบูรณ์
function createProductCard(product) {
    const card = document.createElement('div')
    card.className = 'card'
    card.id = `card-${product.id}`
    
    const title = document.createElement('h3')
    title.textContent = product.name
    
    const price = document.createElement('p')
    price.textContent = `Price: ${product.price} บาท`
    
    const editBtn = document.createElement('button')
    editBtn.className = 'btn-edit'
    editBtn.textContent = 'Edit'
    
    const deleteBtn = document.createElement('button')
    deleteBtn.className = 'btn-delete'
    deleteBtn.textContent = 'Delete'
    
    const actionDiv = document.createElement('div')
    actionDiv.className = 'card-actions'
    actionDiv.appendChild(editBtn)
    actionDiv.appendChild(deleteBtn)
    
    card.appendChild(title)
    card.appendChild(price)
    card.appendChild(actionDiv)
    
    return card
}


// แสดงผล products ทั้งหมด
function renderProducts() {
    const container = document.getElementById('product-list')
    container.innerHTML = '' // ล้างก่อน
    
    products.forEach(product => {
        const card = createProductCard(product)
        container.appendChild(card)
    })
}


// CRUD Operations

// R - Read (Get) - อาจารย์สอนอันนี้อย่างเดียว
function getProducts() {
    renderProducts()
}

// ที่ใช้ใน Integrated Project มี
// แสดง Study Plan
async function renderStudyPlan() {
    try {
        const response = await fetch('/api/study-plans')
        const plans = await response.json()
        
        const container = document.getElementById('study-plan-list')
        container.innerHTML = ''
        
        plans.forEach(plan => {
            const planCard = createStudyPlanCard(plan)
            container.appendChild(planCard)
        })
    } catch (error) {
        console.error('Error:', error)
    }
}

function createStudyPlanCard(plan) {
    const card = document.createElement('div')
    card.className = 'plan-card'
    
    const year = document.createElement('h3')
    year.textContent = `ปี ${plan.year}`
    
    const semester = document.createElement('p')
    semester.textContent = `เทอม ${plan.semester}`
    
    const editBtn = document.createElement('button')
    editBtn.textContent = 'แก้ไข'
    editBtn.onclick = () => editStudyPlan(plan.id)
    
    card.appendChild(year)
    card.appendChild(semester)
    card.appendChild(editBtn)
    
    return card
}


// PBI-5: Modify Study Plan
async function editStudyPlan(planId) {
    try {
        const response = await fetch(`/api/study-plans/${planId}`)
        const plan = await response.json()
        
        // แสดง modal แก้ไข
        showEditModal(plan)
    } catch (error) {
        console.error('Error:', error)
    }
}

async function updateStudyPlan(planId, updatedData) {
    try {
        const response = await fetch(`/api/study-plans/${planId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        })
        
        if (response.ok) {
            renderStudyPlan()
            alert('แก้ไขสำเร็จ')
        }
    } catch (error) {
        console.error('Error:', error)
    }
}


// PBI-6: Cancel Course Reservation
async function deleteReservation(reservationId) {
    if (!confirm('ยืนยันการยกเลิก?')) return
    
    try {
        const response = await fetch(`/api/reservations/${reservationId}`, {
            method: 'DELETE'
        })
        
        if (response.ok) {
            const card = document.getElementById(`reservation-${reservationId}`)
            card.remove()
            alert('ยกเลิกสำเร็จ')
        }
    } catch (error) {
        console.error('Error:', error)
    }
}

// ใช้ DocumentFragment
function renderProductsOptimized() {
    const container = document.getElementById('product-list')
    const fragment = document.createDocumentFragment()
    
    products.forEach(product => {
        const card = createProductCard(product)
        fragment.appendChild(card)
    })
    
    container.innerHTML = ''
    container.appendChild(fragment) // append ครั้งเดียว
}


// Event Delegation
function setupEventDelegation() {
    const container = document.getElementById('product-list')
    
    container.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-edit')) {
            const cardId = e.target.closest('.card').id
            const productId = Number(cardId.split('-')[1])
            editProduct(productId)
        }
        
        if (e.target.classList.contains('btn-delete')) {
            const cardId = e.target.closest('.card').id
            const productId = Number(cardId.split('-')[1])
            deleteProduct(productId)
        }
    })
}