let state = "start";
  let user = { name: "Samuel", balance: 5000 };
  let receiver = { name: "", balance: 3000 };
  let tempAmount = 0;

  function updateDisplay(text) {
    document.getElementById("display").innerText = text;
    document.getElementById("ussdInput").value = "";
  }

  function handleEnter(event) {
    if (event.key === "Enter") {
      let input = document.getElementById("ussdInput").value.trim();
      processUSSD(input);
    }
  }

  function processUSSD(input) {
    switch (state) {
      case "start":
        if (input === "*737#") {
          updateDisplay("1. Check Balance\n2. Deposit\n3. Withdraw\n4. Transfer\n0. Exit");
          state = "mainMenu";
        } else {
          updateDisplay("❌ Invalid code.\nDial *737# to start.");
        }
        break;

      case "mainMenu":
        if (input === "1") {
          updateDisplay(`💰 Your balance is ₦${user.balance}\n\n0. Back`);
          state = "afterBalance";
        } else if (input === "2") {
          updateDisplay("Enter amount to deposit:");
          state = "deposit";
        } else if (input === "3") {
          updateDisplay("Enter amount to withdraw:");
          state = "withdraw";
        } else if (input === "4") {
          updateDisplay("Enter amount to transfer:");
          state = "transferAmount";
        } else if (input === "0") {
          updateDisplay("Thank you for using ChatBank.\nDial *737# to restart.");
          state = "start";
        } else {
          updateDisplay("❌ Invalid option.\n1. Check Balance\n2. Deposit\n3. Withdraw\n4. Transfer\n0. Exit");
        }
        break;

      case "afterBalance":
        if (input === "0") {
          updateDisplay("1. Check Balance\n2. Deposit\n3. Withdraw\n4. Transfer\n0. Exit");
          state = "mainMenu";
        }
        break;

      case "deposit":
        tempAmount = Number(input);
        if (tempAmount > 0) {
          user.balance += tempAmount;
          updateDisplay(`✅ Deposited ₦${tempAmount}\nNew balance: ₦${user.balance}\n\n0. Back`);
          state = "afterTransaction";
        } else {
          updateDisplay("❌ Invalid amount.\nEnter amount to deposit:");
        }
        break;

      case "withdraw":
        tempAmount = Number(input);
        if (tempAmount > 0 && tempAmount <= user.balance) {
          user.balance -= tempAmount;
          updateDisplay(`💸 Withdrawn ₦${tempAmount}\nNew balance: ₦${user.balance}\n\n0. Back`);
          state = "afterTransaction";
        } else {
          updateDisplay("❌ Insufficient or invalid amount.\nEnter amount to withdraw:");
        }
        break;

      case "transferAmount":
        tempAmount = Number(input);
        if (tempAmount > 0 && tempAmount <= user.balance) {
          updateDisplay("Enter receiver name:");
          state = "transferReceiver";
        } else {
          updateDisplay("❌ Invalid or insufficient amount.\nEnter amount to transfer:");
        }
        break;

      case "transferReceiver":
        let name = input.trim();
        if (name.toLowerCase() === receiver.name.toLowerCase()) {
          user.balance -= tempAmount;
          receiver.balance += tempAmount;
          updateDisplay(`🔁 Transferred ₦${tempAmount} to ${receiver.name}\nYour new balance: ₦${user.balance}\n\n0. Back`);
          state = "afterTransaction";
        } else {
          updateDisplay("❌ Receiver not found.\nEnter receiver name:");
        }
        break;

      case "afterTransaction":
        if (input === "0") {
          updateDisplay("1. Check Balance\n2. Deposit\n3. Withdraw\n4. Transfer\n0. Exit");
          state = "mainMenu";
        }
        break;
    }
  }