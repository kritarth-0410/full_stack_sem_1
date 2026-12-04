function handleShow(e) {
    e.preventDefault();

    console.log(e);

    const username = e.target[0].value;
    const email = e.target[1].value;
    const password = e.target[2].value;

    const temp = email.split("@");
    const domain = temp[1];

    if (domain == "zs.ai") {
        console.log(username, email, password);
    } else {
        alert("not allowed");
    }
}