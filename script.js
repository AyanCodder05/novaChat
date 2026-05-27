/*
const messages= JSON.parse(localStorage.getItem("messages")) || [];

//Step-6: RENDER SAVED MESSAGES
const messagesArea = document.getElementById('chatMessages');
// Loop through saved messages
messages.forEach((msg) => {
    // Create message div
    const saveMessage=document.createElement('div');

    // Add classes
    saveMessage.classList.add('message');
    saveMessage.classList.add(msg.type);

    //Create Text ELement
    const textElement =document.createElement('span');
    textElement.textContent=msg.text;

    //Create Timestamp:
    const timestampElement=document.createElement('span');
    timestampElement.classList.add('timestamp');
    timestampElement.textContent=msg.time;

    // Append text and timestamp
    saveMessage.appendChild(textElement);
    saveMessage.appendChild(timestampElement);


    // Add message into chat area
    messagesArea.appendChild(saveMessage);
});


//Step:1- Reusable send message function
function send() {

    // Get input field
    const messageInput = document.getElementById('messageInput');

    // Remove extra spaces
    const message = messageInput.value.trim();

    // create: another element for timestamp
    const timestamp = new Date().toLocaleTimeString();


    // Check empty message
    if (message !== '') {

        // Get message area
        const messagesArea = document.getElementById('chatMessages');

        // Create new div
        const newMessage = document.createElement('div');

        // Add class
        newMessage.classList.add('message');
        newMessage.classList.add('sent');
        // newMessage.classList.add('received')

        // Add text
        

//Step:3-         Instead of:
// newMessage.textContent = message
// you now need:
// separate text element
// inside message container.
        const textElement = document.createElement('span');
        textElement.textContent = message;
        newMessage.appendChild(textElement);
        // Add timestamp element
        const timestampElement = document.createElement('span');
        timestampElement.classList.add('timestamp');
        timestampElement.textContent = timestamp;
        newMessage.appendChild(timestampElement);


        // Step-5: Data permanent 
        const messageData={
            text:message,
            time:timestamp,
            type:"sent"
        }
        messages.push(messageData);

        localStorage.setItem(
            "messages",
            JSON.stringify(messages)
        );


        // Add message into chat area
        messagesArea.appendChild(newMessage);

        // move scrollbar to latest message

        // Math.abs(messagesArea.scrollHeight-messagesArea.clientHeight-messagesArea.scrollTop)<=1
        messagesArea.scrollTop=messagesArea.scrollHeight;

        // Step-4: Clear input field
        messageInput.value = '';

        setTimeout(() => {

            // Create bot message div
            const botMessage = document.createElement('div');

            // Add classes
            botMessage.classList.add('message');
            botMessage.classList.add('received');

            // Create bot text
            const botText = document.createElement('span');

            // Add bot reply text
            const botReply = "Hello!";
            botText.textContent = botReply;

            const botTimestamp = new Date().toLocaleTimeString();
            const botTimestampElement = document.createElement('span');
            botTimestampElement.classList.add('timestamp');
            botTimestampElement.textContent = botTimestamp;

            // Append text into bot message
            botMessage.appendChild(botText);

            botMessage.appendChild(botTimestampElement);

            // Add bot message into chat area
            messagesArea.appendChild(botMessage);

            // Auto scroll again
            messagesArea.scrollTop = messagesArea.scrollHeight;

            // Step 7: BOT MESSAGES SAVED

            const botmessageData={
                text:botReply,
                time:botTimestamp,
                type:"received"
            }
            messages.push(botmessageData);

            localStorage.setItem(
                "messages",
                JSON.stringify(messages)
            );

        }, 1000);
    }
}



// Step-2: Listen keyboard Enter key
document.getElementById('messageInput').addEventListener('keypress', function (event) {

    // Check if Enter key is pressed
    if (event.key === 'Enter') {    
        // Prevent default form submission
        event.preventDefault();
        // Call reusable function
        send();
    }
});



let messages = JSON.parse(localStorage.getItem("messages")) || [];

// Get message area
const messagesArea = document.getElementById('chatMessages');



// Reusable render function
function renderMessage(messageData) {

    // Create message div
    const messageDiv = document.createElement('div');

    // Add classes
    messageDiv.classList.add('message');
    messageDiv.classList.add(messageData.type);

    // Create text element
    const textElement = document.createElement('span');
    textElement.textContent = messageData.text;

    // Create timestamp element
    const timestampElement = document.createElement('span');
    timestampElement.classList.add('timestamp');
    timestampElement.textContent = messageData.time;

    // ADD DELETE BUTTON
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'delete';
    deleteButton.classList.add('delete-btn');

    // Delete message
    deleteButton.addEventListener('click', function () {
        messages = messages.filter((msg) => {
            return msg.id !== messageData.id;
        });

        localStorage.setItem(
            "messages",
            JSON.stringify(messages)
        );

        messagesArea.innerHTML = '';

        messages.forEach((msg) => {
            renderMessage(msg);
        });
    });

    // Edit button:
    // Only sent messages can be edited
    if (messageData.type === "sent") {
        // Create edit button
        const editButton = document.createElement('button');

        // Button text
        editButton.textContent = 'Edit';

        // Add class
        editButton.classList.add('edit-btn');

        // Edit message
        editButton.addEventListener('click', function () {
            // Ask for new text
            const newText = prompt(
                "Edit your message:",
                messageData.text
            );

            // Check empty input
            if (newText && newText.trim() !== '') {
                // Update message text
                messageData.text = newText.trim();

                // Update localStorage
                localStorage.setItem(
                    "messages",
                    JSON.stringify(messages)
                );

                // Clear chat area
                messagesArea.innerHTML = '';

                // Rerender messages
                messages.forEach((msg) => {
                    renderMessage(msg);
                });
            }
        });

        // Append edit button
        messageDiv.appendChild(editButton);
    }

    // Append text and timestamp
    messageDiv.appendChild(textElement);
    messageDiv.appendChild(timestampElement);

    messageDiv.appendChild(deleteButton);
    

    // Add message into chat area
    messagesArea.appendChild(messageDiv);
    

    // Auto scroll
    messagesArea.scrollTop = messagesArea.scrollHeight;
}


function rerenderMessages(){

    messagesArea.innerHTML = '';

    messages.forEach((msg) => {
        renderMessage(msg);
    });
}

// Render saved messages
messages.forEach((msg) => {
    rerenderMessages(msg);
});




// Send message function
function send() {

    // Get input field
    const messageInput = document.getElementById('messageInput');

    // Remove extra spaces
    const message = messageInput.value.trim();

    // Create timestamp
    const timestamp = new Date().toLocaleTimeString();

    // Check empty message
    if (message !== '') {

        const id=Date.now()

        // Create message object
        const messageData = {
            id, 
            text: message,
            time: timestamp,
            type: "sent"
        };

        // Save into array
        messages.push(messageData);

        // Save into localStorage
        localStorage.setItem(
            "messages",
            JSON.stringify(messages)
        );

        // Render message
        renderMessage(messageData);

        // Clear input field
        messageInput.value = '';



        // Fake bot reply
        setTimeout(() => {

            // Bot reply text
            const botReply = "Hello!";

            // Bot timestamp
            const botTimestamp = new Date().toLocaleTimeString();

            // Bot message object
            const botId=Date.now()
            const botmessageData = {
                id: botId,
                text: botReply,
                time: botTimestamp,
                type: "received"
            };

            // Save bot message
            messages.push(botmessageData);

            // Update localStorage
            localStorage.setItem(
                "messages",
                JSON.stringify(messages)
            );

            // Render bot message
            renderMessage(botmessageData);

        }, 1000);
    }
}


// Listen Enter key
document.getElementById('messageInput').addEventListener('keypress', function (event) {

    // Check Enter key
    if (event.key === 'Enter') {

        // Prevent default
        event.preventDefault();

        // Send message
        send();
    }
});

*/



let messages = JSON.parse(localStorage.getItem("messages")) || [];

// Get message area
const messagesArea = document.getElementById('chatMessages');


// Save messages
function saveMessages() {

    localStorage.setItem(
        "messages",
        JSON.stringify(messages)
    );
}


// Rerender all messages
function rerenderMessages() {

    // Clear UI
    messagesArea.innerHTML = '';

    // Render again
    messages.forEach((msg) => {
        renderMessage(msg);
    });
}


// Reusable render function
function renderMessage(messageData) {

    // Create message div
    const messageDiv = document.createElement('div');

    // Add classes
    messageDiv.classList.add('message');
    messageDiv.classList.add(messageData.type);

    // Create text element
    const textElement = document.createElement('span');
    textElement.textContent = messageData.text;

    // Create timestamp element
    const timestampElement = document.createElement('span');

    timestampElement.classList.add('timestamp');

    timestampElement.textContent = messageData.time;

    // Append text and timestamp
    messageDiv.appendChild(textElement);

    messageDiv.appendChild(timestampElement);



    // ONLY sent messages can edit/delete
    if (messageData.type === "sent") {

        // Create action container
        const actionDiv = document.createElement('div');

        actionDiv.classList.add('message-actions');



        // DELETE BUTTON
        const deleteButton = document.createElement('button');

        deleteButton.textContent = 'delete';

        deleteButton.classList.add('delete-btn');



        // Delete message
        deleteButton.addEventListener('click', function () {

            // Remove message from array
            messages = messages.filter((msg) => {
                return msg.id !== messageData.id;
            });

            // Save updated state
            saveMessages();

            // Rerender UI
            rerenderMessages();
        });



        // EDIT BUTTON
        const editButton = document.createElement('button');

        editButton.textContent = 'edit';

        editButton.classList.add('edit-btn');



        // Edit message
        editButton.addEventListener('click', function () {

            // Ask for new text
            const newText = prompt(
                "Edit your message:",
                messageData.text
            );

            // Prevent empty text
            if (newText && newText.trim() !== '') {

                // Update state
                messageData.text = newText.trim();

                // Save updated state
                saveMessages();

                // Rerender UI
                rerenderMessages();
            }
        });



        // Add buttons into action container
        actionDiv.appendChild(editButton);

        actionDiv.appendChild(deleteButton);



        // Add action container into message
        messageDiv.appendChild(actionDiv);
    }



    // Add message into chat area
    messagesArea.appendChild(messageDiv);

    // Auto scroll
    messagesArea.scrollTop = messagesArea.scrollHeight;
}



// Render saved messages
rerenderMessages();



// Send message function
function send() {

    // Get input field
    const messageInput = document.getElementById('messageInput');

    // Remove extra spaces
    const message = messageInput.value.trim();

    // Create timestamp
    const timestamp = new Date().toLocaleTimeString();

    // Prevent empty message
    if (message !== '') {

        // Unique ID
        const id = Date.now();

        // Create message object
        const messageData = {
            id,
            text: message,
            time: timestamp,
            type: "sent"
        };

        // Save into array
        messages.push(messageData);

        // Save localStorage
        saveMessages();

        // Render message
        renderMessage(messageData);

        // Clear input
        messageInput.value = '';



        // Fake bot reply
        setTimeout(() => {

            let botReply = "";

            // Convert lowercase
            const lowerMessage = message.toLowerCase();

            // Simple chatbot logic
            if (lowerMessage === "hi") {
                botReply = "Hello!";
            }

            else if (lowerMessage === "how are you") {
                botReply = "I'm fine!";
            }

            else if (lowerMessage === "bye") {
                botReply = "Goodbye!";
            }

            else {
                botReply = "I don't understand.";
            }



            // Bot timestamp
            const botTimestamp = new Date().toLocaleTimeString();

            // Unique bot ID
            const botId = Date.now();

            // Bot object
            const botmessageData = {
                id: botId,
                text: botReply,
                time: botTimestamp,
                type: "received"
            };

            // Save bot message
            messages.push(botmessageData);

            // Save localStorage
            saveMessages();

            // Render bot message
            renderMessage(botmessageData);

        }, 1000);
    }
}



// Enter key support
document.getElementById('messageInput')
.addEventListener('keydown', function (event) {

    // Check Enter key
    if (event.key === 'Enter') {

        // Prevent default
        event.preventDefault();

        // Send message
        send();
    }
});