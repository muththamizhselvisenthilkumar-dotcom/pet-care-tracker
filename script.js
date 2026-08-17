let pets = [];
let feedings = [];
let medicines = [];
let appointments = [];


/* ADD PET */

function addPet() {

    let name = document.getElementById("petName").value;
    let type = document.getElementById("petType").value;
    let breed = document.getElementById("breed").value;
    let age = document.getElementById("age").value;

    if (name === "" || type === "" || breed === "" || age === "") {

        alert("Please fill all pet details.");

        return;
    }

    pets.push({
        name: name,
        type: type,
        breed: breed,
        age: age
    });

    displayPets();

    document.getElementById("petName").value = "";
    document.getElementById("petType").value = "";
    document.getElementById("breed").value = "";
    document.getElementById("age").value = "";
}


/* DISPLAY PETS */

function displayPets() {

    let list = document.getElementById("petList");

    list.innerHTML = "";

    if (pets.length === 0) {

        list.innerHTML = "<p>No pets added yet.</p>";

        return;
    }

    pets.forEach(function(pet, index) {

        let icon = "🐾";

        if (pet.type === "Dog") icon = "🐶";
        if (pet.type === "Cat") icon = "🐱";
        if (pet.type === "Bird") icon = "🐦";
        if (pet.type === "Rabbit") icon = "🐰";

        list.innerHTML += `

            <div class="pet-card">

                <h3>${icon} ${pet.name}</h3>

                <p>Type: ${pet.type}</p>

                <p>Breed: ${pet.breed}</p>

                <p>Age: ${pet.age} years</p>

                <button
                    class="delete"
                    onclick="deletePet(${index})">
                    Delete
                </button>

            </div>

        `;
    });
}


/* DELETE PET */

function deletePet(index) {

    pets.splice(index, 1);

    displayPets();
}


/* ADD FEEDING */

function addFeeding() {

    let pet = document.getElementById("feedingPet").value;
    let time = document.getElementById("feedingTime").value;
    let food = document.getElementById("food").value;

    if (pet === "" || time === "" || food === "") {

        alert("Please fill all feeding details.");

        return;
    }

    feedings.push({
        pet: pet,
        time: time,
        food: food
    });

    displayFeedings();

    document.getElementById("feedingPet").value = "";
    document.getElementById("feedingTime").value = "";
    document.getElementById("food").value = "";
}


/* DISPLAY FEEDINGS */

function displayFeedings() {

    let list = document.getElementById("feedingList");

    list.innerHTML = "";

    feedings.forEach(function(item, index) {

        list.innerHTML += `

            <div class="record">

                🍖 <strong>${item.pet}</strong><br>

                Time: ${item.time}<br>

                Food: ${item.food}

                <br>

                <button
                    class="delete"
                    onclick="deleteFeeding(${index})">
                    Delete
                </button>

            </div>

        `;
    });
}


function deleteFeeding(index) {

    feedings.splice(index, 1);

    displayFeedings();
}


/* ADD MEDICINE */

function addMedicine() {

    let pet = document.getElementById("medicinePet").value;
    let medicine = document.getElementById("medicine").value;
    let date = document.getElementById("medicineDate").value;

    if (pet === "" || medicine === "" || date === "") {

        alert("Please fill all medicine details.");

        return;
    }

    medicines.push({
        pet: pet,
        medicine: medicine,
        date: date
    });

    displayMedicines();

    document.getElementById("medicinePet").value = "";
    document.getElementById("medicine").value = "";
    document.getElementById("medicineDate").value = "";
}


/* DISPLAY MEDICINES */

function displayMedicines() {

    let list = document.getElementById("medicineList");

    list.innerHTML = "";

    medicines.forEach(function(item, index) {

        list.innerHTML += `

            <div class="record">

                💊 <strong>${item.pet}</strong><br>

                Medicine: ${item.medicine}<br>

                Date: ${item.date}

                <br>

                <button
                    class="delete"
                    onclick="deleteMedicine(${index})">
                    Delete
                </button>

            </div>

        `;
    });
}


function deleteMedicine(index) {

    medicines.splice(index, 1);

    displayMedicines();
}


/* ADD APPOINTMENT */

function addAppointment() {

    let pet = document.getElementById("appointmentPet").value;
    let date = document.getElementById("appointmentDate").value;
    let time = document.getElementById("appointmentTime").value;

    if (pet === "" || date === "" || time === "") {

        alert("Please fill all appointment details.");

        return;
    }

    appointments.push({
        pet: pet,
        date: date,
        time: time
    });

    displayAppointments();

    document.getElementById("appointmentPet").value = "";
    document.getElementById("appointmentDate").value = "";
    document.getElementById("appointmentTime").value = "";
}


/* DISPLAY APPOINTMENTS */

function displayAppointments() {

    let list = document.getElementById("appointmentList");

    list.innerHTML = "";

    appointments.forEach(function(item, index) {

        list.innerHTML += `

            <div class="record">

                📅 <strong>${item.pet}</strong><br>

                Date: ${item.date}<br>

                Time: ${item.time}

                <br>

                <button
                    class="delete"
                    onclick="deleteAppointment(${index})">
                    Delete
                </button>

            </div>

        `;
    });
}


function deleteAppointment(index) {

    appointments.splice(index, 1);

    displayAppointments();
}