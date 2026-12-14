// 1
let students = "nika luka mariami giorgi"
let arr = students.split(" ")
console.log(typeof arr)
console.log(arr[0])
console.log(arr[arr.length - 1])
console.log(arr[1][0])
console.log(arr.length)


// 2
let info = "nino beridze frontend kutaisi"
let [name, surname, profession, city] = info.split(" ")
console.log(`${name} ${surname}, ${profession}, ცხოვრობს ${city}-ში`)



// 3
let text = "I like cats. cats are cute. cats are funny."
console.log(text.replace("cats", "dogs"))
console.log(text.replaceAll("cats", "dogs"))

// replace ცვლის მხოლოდ პირველს
// replaceAll კი ყველა არსებულს

let phone = "555-12-34-56"
console.log(phone.replaceAll("-", " "))


// 4
let email = "nika@gmail.com";
if (email.includes("@")) {
    console.log("ელფოსტა სწორია")
} else {
    console.log("ელფოსტა არასწორია")
}
/////////////////////////
email = "nikagmail.com";
if (email.includes("@")) {
    console.log("ელფოსტა სწორია")
} else {
    console.log("ელფოსტა არასწორია")
}
/////////////////
console.log("Hello".includes("hello"));
// ეს გამოიტანს false ს, იმიტო რო includes() ჩვეულებრივად ხედავს დიდ და პატარა ასოებს და განასხვავებს მათ 
// ამიტომ H და h განსხვავებული სიმბოლოები გამოდის.



// 5
// ternary :
let score1 = 55;
console.log(score1 >= 51 ? "ჩააბარა" : "ვერ ჩააბარა");

// if და else:
let score2 = 55;
if (score2 >= 51) {
    console.log("ჩააბარა");
} else {
    console.log("ვერ ჩააბარა");
}



// 6
let response = "Bearer abc123xyz"
let token = response.split(" ")[1]
console.log(token)
let newResponse = `Bearer ${token}`
console.log(newResponse)


// 7
let word = "hello"
word[0] = "J"
console.log(word) // hello
/////////////////

let arr1 = [1, 2, 3]
arr[0] = "a"
console.log(arr1) // ["a", 2, 3]
//////////////////////////

let mixed = ["nika", 18, null, undefined, {}]
console.log(mixed.length) // 5
console.log(mixed[1]) // 18
console.log(mixed[10]) // undefined
console.log(typeof mixed) // object
// მასივის შეცვლა შეგვიძლია ამიტომ მისი ელემენტები იცვლება
// სტრინგი შეუცვლელია ამიტომ მისი სიმბოლოები პირდაპირ არ იცვლება


// 8
let queue = ["nika", "luka"]
queue.push("mariami")
console.log(queue)
queue.unshift("giorgi")
console.log(queue)
//////////////////////
let removedLast = queue.pop()
console.log(removedLast)
console.log(queue)
///////////////////////
let removedFirst = queue.shift()
console.log(removedFirst)
console.log(queue)


// 9
let input = "   nika bakradze   "
let [name1, surname1] = input.trim().split(" ")
let initials = `${name1[0].toUpperCase()}.${surname1[0].toUpperCase()}.`
let fullName = `${name1[0].toUpperCase()}${name1.slice(1).toLowerCase()} ${surname1[0].toUpperCase()}${surname1.slice(1).toLowerCase()}`
console.log(initials)
console.log(fullName)