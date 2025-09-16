function sendMail(){
    let params = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value,   
    }
    emailjs.send("service_vqz9qnw","template_rbl8jak",params).then(alert("Enail Sent Successfully"));
}

// function emailSend(){
//     var Username = document.getElementById("email").value;
//     var Subject = document.getElementById("subject").value;
//     var Message = document.getElementById("message").value;

//     var messageBody = "Name: " + Username + "<br/> Subject: " + Subject + "<br/> Message: " + Message;

//     Email.send({
//     Host : "s1.maildns.net",
//     Username : "shivamsingh957179@gmail.com",
//     Password : "BC51DD5D69855C14A2EAE4B9E23B4DF6246D",
//     To : 'shivamkumar05939@gmail.com',
//     From : "shivamsingh957179@gmail.com",
//     Subject : "This is the subject",
//     Body : "And this is the body"
// }).then(
//   message => alert(message)
// );
// }