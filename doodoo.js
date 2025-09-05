function checkKeywords() {
    const commandInput = document.getElementById('commandInput'); textBox.value.toLowercase
    const displayButton = document.getElementById('proceedButton');
    const textBox = document.getElementById('responseBox');
    const keyword1 = "hello";
    const keyword2 = "world";
    const keyword3 = "javascript";
    displayButton.addEventListener('click', () => {
        textBox.style.display = 'block'; // Or 'inline-block', 'flex', etc.
    });
}
if (commandInput.includes(keyword1)) {
    textBox.textContent = "You mentioned 'hello'!";
} else if (commandInput.includes(keyword2)) {
    textBox.textContent = "The word 'world' is present!";
} else if (commandInput.includes(keyword3)) {
    textBox.textContent = "JavaScript is cool!";
} else {
    commandInput.textContent = "No specific keywords found.";
}





