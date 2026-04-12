// Initialize EmailJS with your public key
emailjs.init('pb2k46U32EeqcGm0E'); // Replace with your EmailJS public key

document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();

    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Send email using EmailJS
    emailjs.send('service_8203ph5 ', 'template_72qzuln', {
        from_name: name,
        from_email: email,
        message: message,
        to_email: 'maxgamer.star@gmail.com' // Replace with your email
    })
    .then(function(response) {
        alert('Message sent successfully!');
        // Clear form
        document.getElementById('contact-form').reset();
    }, function(error) {
        alert('Failed to send message. Please try again.');
        console.error('EmailJS error:', error);
    });
});</content>
<parameter name="filePath">c:\Users\jseli\OneDrive\Stalinis kompiuteris\animated login page\script.js