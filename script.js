let currentInput = '0';
let previousInput = '';
let operation = null;
let display = '0';
    
outputElement = document.getElementById('result')
const MAX_DISPLAY_LENGTH = 12;
    
function formatDisplay(number) 
{
    if (number === 'Ошибка') return 'Ошибка';
    const num = parseFloat(number.toFixed(10));
    let str = num.toString().replace(/\.?0+$/, '');
    
    if (str.length > MAX_DISPLAY_LENGTH) 
    {
        if (str.includes('.')) 
        {
            const [integerPart, decimalPart] = str.split('.');
            if (integerPart.length > MAX_DISPLAY_LENGTH) 
            {
                return num.toExponential(5);
            }
            const availableDecimals = MAX_DISPLAY_LENGTH - integerPart.length - 1;
            return `${integerPart}.${decimalPart.slice(0, availableDecimals)}`;
        }
        return num.toExponential(5);
    }
    return str;
}
    
function updateDisplay() 
{
    resultDisplay.textContent = display;
}

function calculate() 
{
    if (!previousInput || !operation) return;
    
    const num1 = parseFloat(previousInput);
    const num2 = parseFloat(currentInput);
    let result;

    switch (operation) 
    {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case 'x':
            result = num1 * num2;
            break;
        case '/':
            result = num2 !== 0 ? num1 / num2 : 'Ошибка';
            break;
        default:
            return;
    }

    currentInput = formatDisplay(result);
    display = currentInput;
    previousInput = '';
    operation = null;
    updateDisplay();
}

document.querySelectorAll('.my-btn').forEach(button => 
{
    button.addEventListener('click', () => 
    {
        const value = button.textContent;

        // Числовые значения и точка
        if (/[0-9.]/.test(value)) 
        {
            if (currentInput === '0' && value !== '.') 
            {
                currentInput = value;
            } 
            else if (value === '.' && currentInput.includes('.')) 
            {
                return;
            } 
            else if (currentInput.length >= MAX_DISPLAY_LENGTH) 
            {
                return;
            } 
            else 
            {
                currentInput += value;
            }
            if (operation) 
            {
                display = `${previousInput} ${operation} ${currentInput}`;
            } 
            else 
            {
                display = currentInput;
            }
            updateDisplay();
        }

        // Операции
        if (['+', '-', 'x', '/'].includes(value)) 
        {
            if (operation && previousInput) 
            {
                calculate();
            }
            operation = value;
            previousInput = currentInput;
            currentInput = '0';
            display = `${previousInput} ${operation} `;
            updateDisplay();
        }

        // Равно
        if (value === '=') 
        {
            if (operation && previousInput) 
            {
                calculate();
            }
        }

        // Сброс
        if (value === 'C') 
        {
            currentInput = '0';
            previousInput = '';
            operation = null;
            display = '0';
            updateDisplay();
        }

        // Смена знака
        if (value === '+/-') 
        {
            currentInput = formatDisplay(parseFloat(currentInput) * -1);
            if (operation) 
            {
                display = `${previousInput} ${operation} ${currentInput}`;
            } 
            else 
            {
                display = currentInput;
            }
            updateDisplay();
        }

        // Процент
        if (value === '%') 
        {
            if (previousInput && operation) 
            {
                const percent = (parseFloat(previousInput) * parseFloat(currentInput)) / 100;
                currentInput = formatDisplay(percent);
                display = `${previousInput} ${operation} ${currentInput}`;
                updateDisplay();
            } 
            else 
            {
                currentInput = formatDisplay(parseFloat(currentInput) / 100);
                display = currentInput;
                updateDisplay();
            }
        }
    });
});

updateDisplay();
