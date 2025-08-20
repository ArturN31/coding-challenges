const summingNumbers = () => {
    let total = 0;

    for (let i = 0; i < 1000; i++) {
        if (i % 3 === 0) total += i;
        else if (i % 5 === 0) total += i;
    }

    let body = document.querySelector('body');
    let p = document.createElement('p');
    body.appendChild(p)
    p.innerText = `Summing Numbers: ${total}`;
}

summingNumbers();

const sequences = () => {
    let a = 1;
    let b = 2;
    let largestEven = 0;
    let secondLargestEven = 0;

    while (true) {
        let nextValue = a + b;

        if (nextValue >= 4000000) break;

        if (nextValue % 2 === 0) {
            secondLargestEven = largestEven
            largestEven = nextValue
        }

        a = b;
        b = nextValue;
    }

    const sumOfLargestTwoEvens = largestEven + secondLargestEven;

    let body = document.querySelector('body');
    let p = document.createElement('p');
    body.appendChild(p)
    p.innerText = `Sequences: ${sumOfLargestTwoEvens}`
}

sequences();

//added post interview
const countDivisors = (number) => {
    let divisorCount = 0;

    for (let i = 1; i <= Math.sqrt(number); i++) {
        if (number % i === 0) divisorCount += 2;
    }

    return divisorCount;
}

const triangleNumber = () => {
    let triangleNumber = 0;
    let term = 0;

    while (true) {
        term++;
        triangleNumber += term;
        divisorCount = countDivisors(triangleNumber);
        if (divisorCount > 500) break;
    }

    let body = document.querySelector('body');
    let p = document.createElement('p');
    body.appendChild(p);
    p.innerText = `Triangle Number: ${triangleNumber}`;
}

triangleNumber();