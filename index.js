import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getDatabase,
        ref,
        push,
        onValue,
        remove
                 } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-database.js";
const firebaseConfig = {
    databaseURL: "https://leads-tracker-app-f8240-default-rtdb.asia-southeast1.firebasedatabase.app/"
}
const app = initializeApp(firebaseConfig)
const database=getDatabase(app)
const referenceInDB=ref(database,"Leads")

const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteBTN=document.getElementById("delete-btn")



function render(leads) {
    let listItems = ""

    for (let i = 0; i < leads.length; i++) {
        listItems += `
            <li>
                <a target='_blank' href='${leads[i]}'>
                    ${leads[i]}
                </a>
            </li>
        `
    }
    ulEl.innerHTML = listItems  
}

onValue(referenceInDB,function(snapshot){
    const snapshotExists=snapshot.exists()
    if(snapshotExists){
        const snapshotValue=snapshot.val() //get values from firebase
        const leads=Object.values(snapshotValue)  //convert objects in array
        render(leads)
    }
})
deleteBTN.addEventListener("dblclick",function(){ //this will clear local storage, leads array and also cleasr DOM
    remove(referenceInDB)
    ulEl.innerHTML=""
})

inputBtn.addEventListener("click", function() {
    push(referenceInDB,inputEl.value)
    inputEl.value = ""
   
})



