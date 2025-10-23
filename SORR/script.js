document.addEventListener('DOMContentLoaded', () => {
    const messages = document.querySelectorAll('.appear');
    
    const showMessages = (index = 0) => {
        if (index < messages.length) {
            setTimeout(() => {
                messages[index].classList.add('visible');
                showMessages(index + 1);
            }, 2000);
        }
    };

    showMessages();
});