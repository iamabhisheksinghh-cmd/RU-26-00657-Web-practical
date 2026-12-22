const calculatorForm = document.querySelector("#calculator-form");
const firstNumberInput = document.querySelector("#first-number");
const secondNumberInput = document.querySelector("#second-number");
const resultOutput = document.querySelector("#result");
const resultMessage = document.querySelector("#message");
const operationButtons = document.querySelectorAll("[data-operation]");

function add(firstNumber, secondNumber) {
  return firstNumber + secondNumber;
}

function subtract(firstNumber, secondNumber) {
  return firstNumber - secondNumber;
}

function multiply(firstNumber, secondNumber) {
  return firstNumber * secondNumber;
}

function divide(firstNumber, secondNumber) {
  if (secondNumber === 0) {
    throw new RangeError("Cannot divide by zero.");
  }

  return firstNumber / secondNumber;
}

const operations = {
  add,
  subtract,
  multiply,
  divide
};

function showMessage(message, isError) {
  resultMessage.textContent = message;
  resultMessage.classList.toggle("is-error", isError);
}

function calculate(operationName) {
  const firstNumber = firstNumberInput.valueAsNumber;
  const secondNumber = secondNumberInput.valueAsNumber;

  if (!calculatorForm.reportValidity()) {
    showMessage("Enter a valid number in both fields.", true);
    return;
  }

  if (!Number.isFinite(firstNumber) || !Number.isFinite(secondNumber)) {
    showMessage("Please enter two finite numbers.", true);
    return;
  }

  try {
    const result = operations[operationName](firstNumber, secondNumber);

    if (!Number.isFinite(result)) {
      showMessage("The result is too large to display.", true);
      return;
    }

    resultOutput.textContent = String(Number(result.toPrecision(12)));
    showMessage("Calculation complete.", false);
  } catch (error) {
    if (!(error instanceof RangeError)) {
      throw error;
    }

    showMessage(error.message, true);
  }
}

operationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    calculate(button.dataset.operation);
  });
});

calculatorForm.addEventListener("reset", () => {
  resultOutput.textContent = "0";
  showMessage("Your answer will appear here", false);
});

[firstNumberInput, secondNumberInput].forEach((input) => {
  input.addEventListener("input", () => {
    if (resultMessage.classList.contains("is-error")) {
      showMessage("Choose an operation to calculate.", false);
    }
  });
});
