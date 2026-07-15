const textareaField = document.getElementById('name')
const pencilToType ='✏️'
const textToType = 'Hi, I am virtual assistant!'
let index = 0;

const typeEffect = () => {
    if (index < textToType.length) {
        textareaField.value += textToType.charAt(index)
        index++
        setTimeout(typeEffect, 100)
    }
    else {
        textareaField.value = ' '
        index = 0
    }
}

setInterval(typeEffect, 5000)


