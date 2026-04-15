document.addEventListener('DOMContentLoaded', function() {
    const palette = document.getElementById('palette');
    const generateBtn = document.getElementById('generate-btn');

    // Generate initial palette
    generatePalette();

    // Event listener for generate button
    generateBtn.addEventListener('click', generatePalette);

    function generatePalette() {
        palette.innerHTML = '';
        for (let i = 0; i < 6; i++) {
            const color = generateRandomColor();
            createColorBox(color);
        }
    }

    function generateRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    function createColorBox(color) {
        const colorBox = document.createElement('div');
        colorBox.className = 'color-box';
        colorBox.style.backgroundColor = color;

        const colorDisplay = document.createElement('div');
        colorDisplay.className = 'color-display';
        colorDisplay.textContent = color;

        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.textContent = 'Copy';
        copyBtn.addEventListener('click', function() {
            copyToClipboard(color);
        });

        colorBox.appendChild(colorDisplay);
        colorBox.appendChild(copyBtn);
        palette.appendChild(colorBox);
    }

    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(function() {
            alert('Copied to clipboard: ' + text);
        }, function(err) {
            console.error('Could not copy text: ', err);
        });
    }
});