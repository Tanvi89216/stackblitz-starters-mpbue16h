//question 1
function printOdd(arr) {
  let result = '';

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      result += arr[i] + ' ';
    }
  }
  document.body.innerHTML +=
    "<div class='box'><h3>Que 1: Odd Numbers</h3>" + result + '</div>';
}

printOdd([1, 2, 3, 4, 5]);

// question 2

function countOdd(arr) {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      count++;
    }
  }
  return count;
}
let result = countOdd([3, 6, 9, 10]);
document.body.innerHTML +=
  "<div class='box'><h3>Que 2: Count of Odd Numbers:</h3> " + result + '</div>';

//question 3
function printReverse(arr) {
  let result = '';
  for (let i = arr.length - 1; i >= 0; i--) {
    result += arr[i] + ' ';
  }
  document.body.innerHTML +=
    "<div class='box'><h3> Que 3: Reverse Array:</h3> " + result + '</div>';
}
printReverse([10, 20, 30]);

// question 4
function multiplyByFive(arr) {
  let newArr = [];

  for (let i = 0; i < arr.length; i++) {
    newArr[i] = arr[i] * 5;
  }

  return newArr;
}

let multiplyResult = multiplyByFive([2, 4]);

document.body.innerHTML +=
  "<div class='box'><h3>Que 4: After Multiply by 5:</h3> " +
  multiplyResult +
  '</div>';

// question 5
function findMin(arr) {
  let min = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}
let minResult = findMin([8, 3, 6, 1]);
document.body.innerHTML +=
  "<div class='box'><h3>Que 5: Smallest Number: </h3>" + minResult + '</div>';

//question 6
function printPositive(arr) {
  let result = '';

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 0) {
      result += arr[i] + ' ';
    }
  }
  document.body.innerHTML +=
    "<div class='box'><h3> Que 6: Positive Numbers: </h3>" + result + '</div>';
}
printPositive([-2, 5, -1, 7]);

// question 7:
function countGreater(arr) {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 10) {
      count++;
    }
  }
  return count;
}
let countResult = countGreater([5, 12, 20, 8]);
document.body.innerHTML +=
  "<div class='box'><h3> Que 7: Count > 10:</h3>" + countResult + '</div>';

//question 8
function makeNegative(arr) {
  let newArr = [];

  for (let i = 0; i < arr.length; i++) {
    newArr[i] = -Math.abs(arr[i]);
  }

  return newArr;
}
let negResult = makeNegative([2, -4, 5]);
document.body.innerHTML +=
  "<div class='box'><h3>Que 8: Negative Numbers:</h3> " + negResult + '</div>';

//question 9
function printIndexValue(arr) {
  let result = '';

  for (let i = 0; i < arr.length; i++) {
    result += 'Index ' + i + ' : ' + arr[i] + '<br>';
  }

  document.body.innerHTML +=
    "<div class='box'><h3>Que 9: Index with Value:</h3>" + result + '</div>';
}
printIndexValue([10, 20]);

//question 10
function sumEven(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      sum += arr[i];
    }
  }
  return sum;
}
let sumResult = sumEven([1, 2, 4, 5]);

document.body.innerHTML +=
  "<div class='box'><h3>Que 10: Sum of Even Numbers:</h3> " +
  sumResult +
  '</div>';

//question 11
function incrementArray(arr) {
  let newArr = [];

  for (let i = 0; i < arr.length; i++) {
    newArr[i] = arr[i] + 1;
  }
  return newArr;
}
let incResult = incrementArray([4, 7]);
document.body.innerHTML +=
  "<div class='box'><h3>Que 11: Increment Array:</h3> " + incResult + '</div>';

//question 12
function hasZero(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 0) {
      return true;
    }
  }
  return false;
}
let zeroResult = hasZero([3, 0, 5]);
document.body.innerHTML +=
  "<div class='box'><h3>Que 12: Has Zero:</h3> " + zeroResult + '</div>';
