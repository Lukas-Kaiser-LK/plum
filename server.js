// const meetingname = document.querySelector(meetingname)
const meetings = [
    'Plum Brainstroming',
    'Robotics Meeting 2'];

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
            createdmeeting = JSON.parse(chunks.toString()) // Turn the chunks into JSON text, then into a JavaScript value/
            meetings.unshift(createdmeeting) // Add the new meeting name into the meeting list.
        })


        // console.log("test ",requesttext)
        // console.log("body ",requestbody)
        // let createdmeeting = JSON.parse(request.body)
        // console.log(createdmeeting)
        // createdmeeting = createdmeeting.json()
        // meetings.unshift(createdmeeting);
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