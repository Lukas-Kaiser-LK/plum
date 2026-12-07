// const meetingname = document.querySelector(meetingname)
const meetings = [
    {
        id: 'ba29574a-c952-4a8d-ac71-88fb92876cd7',
        name: 'Plum Brainstroming'
    },
    {
        id: '1186a9fc-5e1a-4253-967a-f8c7b088c877',
        name: 'Robotics Meeting 2'
    }
];

const http = require("node:http");

const server = http.createServer(function (request, response) {
    response.setHeader("Access-Control-Allow-Origin", "*") // Google blocks different origins. But it's needed for local testing. Remove this part later.
    if(request.url == '/') {
        console.log('main page');
        response.end('plum, accurate meeting transcription tool');
    }
    else if(request.url == '/meetings') {
        console.log("meetings");
        response.end(JSON.stringify(meetings))
    }
    else if(request.url == '/meetings/new') {
        console.log('newmeeting');
        // Recieve the created meeting data and save it into the server.
        let chunks = ""
        let createdmeeting
        request.on("data", function (chunk) { // Recieve part of the new meeting name inside a chunk.
            chunks = chunks + chunk // Gather every piece of chunk together.
        })
        request.on("end", function () { // Wait for all the chunks to arrive.
            createdmeeting = JSON.parse(chunks.toString()); // Turn the chunks into JSON text, then into a JavaScript value/
            meetings.unshift(createdmeeting); // Add the new meeting name into the meeting list.
            response.end();
        })
    }
    else if(request.url == '/meetings/update') {
        console.log('meetingupdate');
        // Recieve the updated meeting data and change the info in the server.
        let chunks = ""
        let updatedmeeting
        request.on("data", function (chunk) { // Recieve part of the new meeting name inside a chunk.
            chunks = chunks + chunk // Gather every piece of chunk together.
        })
        request.on("end", function () { // Wait for all the chunks to arrive.
            updatedmeeting = JSON.parse(chunks.toString()) // Turn the chunks into JSON text, then into a JavaScript value/

            for (const meeting of meetings) {
                if (meeting.id == updatedmeeting.id) {
                    meeting.name = updatedmeeting.name;
                }
            }
            response.end();
        })

    }
    else if(request.url == '/login') {
        console.log("login");
        response.end('please login with your apple account');
    }
    else if(request.url == '/about') {
        console.log("about");
        response.end('plum is founded 6 months later from now');
    }
    else {
        response.end('page not found');
    }
}
);
server.listen(3000);
console.log("Server status:",server.listening);