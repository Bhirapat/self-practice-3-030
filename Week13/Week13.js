// ตัวอย่างข้อมูล
const items = [
    { id: 1, name: "Item 1", price: 100 },
    { id: 2, name: "Item 2", price: 200 },
    { id: 3, name: "Item 3", price: 300 }
]


// สร้าง Card (ทบทวนจาก week 12)
function createItemCard(item) {
    const card = document.createElement('div')
    card.className = 'card'
    card.id = `card-${item.id}`
    
    const name = document.createElement('h3')
    name.textContent = item.name
    
    const price = document.createElement('p')
    price.textContent = `Price: ${item.price}`
    
    // ปุ่ม Edit
    const editBtn = document.createElement('button')
    editBtn.className = 'btn-edit'
    editBtn.textContent = 'Edit'
    editBtn.onclick = () => editItem(item.id)
    
    // ปุ่ม Delete
    const deleteBtn = document.createElement('button')
    deleteBtn.className = 'btn-delete'
    deleteBtn.textContent = 'Delete'
    deleteBtn.onclick = () => deleteItem(item.id)
    
    const actions = document.createElement('div')
    actions.className = 'actions'
    actions.appendChild(editBtn)
    actions.appendChild(deleteBtn)
    
    card.appendChild(name)
    card.appendChild(price)
    card.appendChild(actions)
    
    return card
}


// Render items ทั้งหมด
function renderItems() {
    const container = document.getElementById('item-list')
    container.innerHTML = ''
    
    items.forEach(item => {
        const card = createItemCard(item)
        container.appendChild(card)
    })
}


// C - Create (สอนสัปดาห์นี้)
function createItem() {
    const name = document.getElementById('item-name').value
    const price = document.getElementById('item-price').value
    
    if (!name || !price) {
        alert('กรุณากรอกข้อมูลให้ครบ')
        return
    }
    
    const newItem = {
        id: items.length + 1,
        name: name,
        price: Number(price)
    }
    
    items.push(newItem)
    renderItems()
    
    // ล้าง form
    document.getElementById('item-name').value = ''
    document.getElementById('item-price').value = ''
}


// U - Update (สอนสัปดาห์นี้)
function editItem(id) {
    const item = items.find(i => i.id === id)
    if (!item) return
    
    // แสดง modal หรือ form
    const newName = prompt('Edit name:', item.name)
    const newPrice = prompt('Edit price:', item.price)
    
    if (newName && newPrice) {
        item.name = newName
        item.price = Number(newPrice)
        renderItems()
    }
}


// D - Delete (สอนสัปดาห์นี้)
function deleteItem(id) {
    if (!confirm('ยืนยันการลบ?')) return
    
    const index = items.findIndex(i => i.id === id)
    if (index !== -1) {
        items.splice(index, 1)
        renderItems()
    }
}


// R - Read (ทบทวนจาก week 12)
function getItems() {
    renderItems()
}


// เชื่อมกับ API จริง
// ในโปรเจคจริงจะใช้แบบนี้

// Create กับ API
async function createItemAPI() {
    const name = document.getElementById('item-name').value
    const price = document.getElementById('item-price').value
    
    try {
        const response = await fetch('/api/items', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, price })
        })
        
        if (response.ok) {
            const newItem = await response.json()
            items.push(newItem)
            renderItems()
            alert('เพิ่มสำเร็จ')
        }
    } catch (error) {
        console.error('Error:', error)
        alert('เกิดข้อผิดพลาด')
    }
}


// Update กับ API
async function updateItemAPI(id, data) {
    try {
        const response = await fetch(`/api/items/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
        
        if (response.ok) {
            const updatedItem = await response.json()
            const index = items.findIndex(i => i.id === id)
            if (index !== -1) {
                items[index] = updatedItem
                renderItems()
                alert('แก้ไขสำเร็จ')
            }
        }
    } catch (error) {
        console.error('Error:', error)
        alert('เกิดข้อผิดพลาด')
    }
}


// Delete กับ API
async function deleteItemAPI(id) {
    if (!confirm('ยืนยันการลบ?')) return
    
    try {
        const response = await fetch(`/api/items/${id}`, {
            method: 'DELETE'
        })
        
        if (response.ok) {
            const index = items.findIndex(i => i.id === id)
            if (index !== -1) {
                items.splice(index, 1)
                renderItems()
                alert('ลบสำเร็จ')
            }
        }
    } catch (error) {
        console.error('Error:', error)
        alert('เกิดข้อผิดพลาด')
    }
}


// สามารถปรับช้ใน integrated Project อาจจะไม่ถูกเพราะตัวนี้ผมเอาจาก gen ai มาผสมๆละแก้ไขเรื่อยๆ  

// PBI-5: Modify Study Plan - ต้องใช้ Update
async function updateStudyPlan(planId) {
    const plan = studyPlans.find(p => p.id === planId)
    if (!plan) return
    
    // แสดง modal แก้ไข
    const newYear = prompt('ปีการศึกษา:', plan.year)
    const newSemester = prompt('ภาคการศึกษา:', plan.semester)
    
    if (newYear && newSemester) {
        try {
            const response = await fetch(`/api/study-plans/${planId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    year: Number(newYear),
                    semester: Number(newSemester)
                })
            })
            
            if (response.ok) {
                renderStudyPlans()
                alert('แก้ไขสำเร็จ')
            }
        } catch (error) {
            console.error('Error:', error)
        }
    }
}