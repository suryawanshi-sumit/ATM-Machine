//console.log("Hello Sumit");
//alert("This is alert msg");

// let a = 90;
// let b = 78;
// if (a > b) {
//   console.log(a, "is greater");
// } else {
//   console.log(b, "is greater");
// }

// let a = 90;
// let b = "CoDing";
// let c = 25.36;
// let d = "SeeKho";
// console.log(a, "This is", b, "float no.", c, "This is", d);
// console.log(`${a} This is ${b} float no. ${c} This is ${d}`);

// let a = 10;
// let b = 21.2;
// let c = "sumit";
// let d;
// console.log(typeof a, typeof b, typeof c, typeof d);
// let obj = { name: "sumit", age: "21" };
// console.log(obj, typeof obj);

// if ("5" == 5) {
//   console.log("True");
// } else {
//   console.log("False");
// }

// if ("5" === 5) {
//   console.log("True");
// } else {
//   console.log("False");
// }

//.......................................... ATM MACHINE ............................................
class BankAccount {
  constructor(ownername, balance) {
    this.ownername = ownername;
    this.balance = balance;
  }
  deposit(amount) {
    if (amount > 0) {
      this.balance += amount;
      alert(
        `${this.ownername} deposited ${amount}... Current balance is ${this.balance}`
      );
    } else {
      alert("Deposit amount must be positive");
    }
  }

  withdraw(amount) {
    if (amount <= 0) {
      alert("Withdraw amount must be positive");
    } else if (amount > this.balance) {
      alert("Insufficient balance");
    } else {
      if (amount <= this.balance) {
        this.balance -= amount;
        alert(
          `${this.ownername} withdraw ${amount}... Current balance is ${this.balance}`
        );
      }
    }
  }

  checkbalance() {
    alert(`${this.ownername}, your current balance is ${this.balance}`);
  }
}

let account = new BankAccount("Sumit", 1000);

while (true) {
  let choice = prompt(
    "=====ATM MACHINE=====\n 1.Check Balance\n 2.Deposit Money\n 3.Withdraw Money\n 4.Exit\n=============================\n Enter your choice(1-4):"
  );

  if (choice === "1") {
    account.checkbalance();
  } else if (choice === "2") {
    let amount = parseFloat(prompt("Enter amount to deposit:"));
    account.deposit(amount);
  } else if (choice === "3") {
    let amount = parseFloat(prompt("Enter amount to withdraw:"));
    account.withdraw(amount);
  } else if (choice === "4") {
    alert("Thank you for using ATM");
    break;
  } else {
    alert("Invalid option... Please try again.");
  }
}

// ..........................Example 3................................
// document.getElementById("changeOrder").addEventListener("click", function () {
//   document.getElementById("coffeeType").textContent = "Espresso";
// });

// ..........................Example 7................................
// Get the parent container element by its ID
// const teaList = document.getElementById("teaList");

// // Add a single 'click' event listener to the parent container
// teaList.addEventListener("click", function (event) {
//   // Check if the clicked element (event.target) is a list item (li)
//   // You can use the 'matches()' method or check the 'tagName'
//   if (event.target && event.target.matches("li.teaItem")) {
//     // Optional: Remove 'selected' class from previously selected item (if any)
//     // This makes sure only one item is selected at a time
//     const currentlySelected = document.querySelector(".selected");
//     if (currentlySelected) {
//       currentlySelected.classList.remove("selected");
//     }

//     // Add a 'selected' class to the clicked list item
//     event.target.classList.add("selected");

//     // Log the text content of the selected tea to the console
//     console.log("Selected Tea:", event.target.textContent);

//     // Optional: Update the <p> tag with the selected tea
//     const statusParagraph = document.querySelector("#example-7 p");
//     if (statusParagraph) {
//       statusParagraph.textContent = `Selected: ${event.target.textContent}`;
//     }
//   }
// });

// document.getElementById("teaList").addEventListener("click", function (event) {
//   let hold = event.target;
//   let value = hold.textContent;
//   alert(`You orederd ${value}`);
// });
