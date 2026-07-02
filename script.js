let studentNames = ['Isaac', 'Temiloluwa', 'Glory', 'Ubaydah', 'Doyin', 'Emmanuel', 'Oseoluwa', 'Elizabeth', 'Aisha', 'Abiola', 'Dara']

// console.log(studentNames[0]);
// console.log(studentNames.length);
// console.log(studentNames[studentNames.length - 1]);

// const display_students = document.getElementById('display_students');
// display_students.innerHTML = studentNames

// iterator
// for (let i = 0; i < studentNames.length; i++) {
//     console.log(studentNames[i]);
// }

// for (let i = studentNames.length - 1; i >= 0; i--) {
//     console.log(studentNames[i]);
// }

// create an array of products - iing, length, length - 1, looping through an array, reverse display

for (let i = 0; i < studentNames.length; i++) {
    // display_students.innerHTML += `<p>${studentNames[i]}</p>`
    // if(i < 6) {
    //     list.innerHTML += `<li>${studentNames[i]}</li>`
    // }
    
    // if (i == 2 || i == 6) {
    //     list.innerHTML += ``
    // } else {
    //     list.innerHTML += `<li>${studentNames[i]}</li>`
    // }

    // if (studentNames[i] != 'Glory' && studentNames[i] != 'Oseoluwa') {
    //     list.innerHTML += `<li>${studentNames[i]}</li>`
    // }

    if (i < studentNames.length - 1) {
        list.innerHTML += `<li>${studentNames[i]}</li>`
    }
}

const table = document.getElementById('table')
function display() {
    for (let i = 0; i < studentNames.length; i++) {
        table.innerHTML += `<tr>
            <td class='text-success'>${i+1}</td>
            <td class='text-success'>${studentNames[i]}</td>
            <td onclick='deleteStudent(${i})' class="bi bi-trash text-danger fs-5"></td>
        </tr>`
    }
}

display()

function addStudent() {
    let userInput = document.getElementById('userInput').value;

    // check if name already exist
    if (studentNames.indexOf(userInput) != -1) {
        alert('Student name already exist!!')
    } else {
        // console.log('student not found');
        studentNames.push(userInput) // add new item to an existing array
        console.log(studentNames);
    
        table.innerHTML = ''
        display()
    }

    // for (let i = studentNames.length - 1; i < studentNames.length; i++) {
    //     table.innerHTML += `<tr>
    //         <td>${i + 1}</td>
    //         <td>${userInput}</td>
    //     </tr>`
    // }
}

// Parameterized functions - functions with parameters. A p
// let numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
// numbers = [...numbers.slice(0, 3), ...numbers.slice(1)]
// console.log( numbers);

// Slice method
let letters = ['b', 'y', 'g', 'c', 'o', 'm']
letters = [...letters.slice(0,2), ...letters.slice(3)]
console.log(letters);

function deleteStudent(val) {
    // Splice method
    // studentNames.splice(val, 1)
    // console.log(studentNames);
    // table.innerHTML= ''
    // display()
    
    
    // Slice method
    studentNames = [...studentNames.slice(0,val), ...studentNames.slice(val+1)]
    table.innerHTML = ''
    display()
}

// OTP GEnerator, Ticket number generator
// Math.random

// function removeLast() {
//     studentNames.pop()
//     console.log(studentNames);
//     table.innerHTML = ''
//     display()
// }

// Design a random student matric number generator that does not repeat values | add it to an array | displaying the entire array to the user
// A recharge card generator
