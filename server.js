const express = require("express");
const app = express();
app.use(express.json()); // Parse incoming JSON requests

// "Cross-Origin Resource Sharing.". Makes the frontend work even the origin is different. Remove it once deployed.
const cors = require("cors");
app.use(cors());

const meetings = [
    {
        id: 'ba29574a-c952-4a8d-ac71-88fb92576cd7',
        name: 'Flying Creativity'
    }
];

app.get("/meetings", function(req, res) {
    res.json(meetings)
})

// Recieve the created new meeting. Add into the meeting list.
app.post("/meetings/new", function(req, res) {
    meetings.unshift(req.body)
    console.log('New Meting is created.')
    res.send()
})

// Recieve the new meeting name. Update it's name.
app.post("/meetings/update", function(req, res) {
    console.log("Meeting Name is set to:", req.body)

    for (const meeting of meetings) {
        if(meeting.id == req.body.id) {
            meeting.name = req.body.name
        }
    } 
    res.send()
})

app.get("/about", function(req, res) {
    res.send("About me!")
})

const server = app.listen(3001)
console.log("Server Listen:", server.listening)