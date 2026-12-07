const createmeetingbutton = document.querySelector("#createmeeting");
const meetingslist = document.querySelector("#meetingslist");

// Load the previous meeting from the server.
async function loadmeetings() {
    let previousmeetings = await fetch("http://localhost:3001/meetings")
    previousmeetings = await previousmeetings.json(); 
    for (const previousmeeting of previousmeetings) { // Creating a loop for seperating previous meetings.
        const meetingitem = document.createElement("li");
        const meetingname = document.createElement("span");
        meetingitem.dataset.meetingid = previousmeeting.id
        meetingitem.append(meetingname);
        meetingname.append(previousmeeting.name);
        meetingslist.append(meetingitem);
    }
}
loadmeetings();

// Create a new meeting item.
let meetingname;
createmeetingbutton.addEventListener(
    "click",
    async function () {
        const meetingitem = document.createElement("li");
        const meetingname = document.createElement("span");
        const today = new Date().toLocaleDateString("us-US",{day: "numeric", month: "long", year: "numeric"});
        const id = crypto.randomUUID(); // Create a meeting id.
        meetingitem.dataset.meetingid = id
        meetingname.tabIndex = "0";
        meetingitem.append(meetingname);
        meetingname.textContent = "New Meeting | " + today;
        meetingslist.prepend(meetingitem);
        meetingname.click();
        await fetch("http://localhost:3001/meetings/new", { // Triggering meeting creation in the server.
            method: "POST", // What kind of request we are sending to server.
            headers: {"Content-Type": "application/json"}, // Info we are responding is in JSON format.
            body: JSON.stringify({
                "name": meetingname.textContent,
                'id': id 
            }),
        },
    );
});

// Shotcut for creating a meeting.
let ntimestamp
let mtimestamp
addEventListener(
    "keydown",
    function (keyinfo) {
        if(keyinfo.target.tagName != "INPUT") { // If user is not curently editing a meeting.
            if(keyinfo.key == "n") {
                // Measures N timestamp.
                ntimestamp = keyinfo.timeStamp;
                // Supportive shortcut: If you try to press N & M at the time, sometimes you might press M first. This makes sures meetting will be created anyway.
                if(ntimestamp - mtimestamp < 50) {
                    keyinfo.preventDefault();
                    createmeetingbutton.click();
                }
            }

            if(keyinfo.key == "m") {
                // Measures M timestamp.
                mtimestamp = keyinfo.timeStamp
                // Main shortcu t: Press N then M to create a meeting.
                if(mtimestamp - ntimestamp < 600) {
                    keyinfo.preventDefault();
                    createmeetingbutton.click();
                }
            }
        }
    }
)

// Edit meeting names.
meetingslist.addEventListener(
    "click",
    function (clickinfo) {
        // Enable name editing for the meetings.
        const clickedmeeting = clickinfo.target;
        let meetingname = clickedmeeting.textContent
        const editablemeeting = document.createElement("input"); // Create editable meeting as an input
        const meetingid = clickinfo.target.parentElement.dataset.meetingid // Identify the meeting id.

        if(clickedmeeting.tagName == "SPAN") { // Trigger of identifying meeting name is clicked.
            editablemeeting.value = meetingname; // the default value of the editable meeting
            clickedmeeting.replaceWith(editablemeeting);
            editablemeeting.focus();
            editablemeeting.select();

        // Save the edited meeting name.
            // Shortcuts for saving the name.
            editablemeeting.addEventListener(
                "keydown",
                function (keyinfo) {
                    if(keyinfo.key == "Escape" || keyinfo.key == "Enter") {
                        editablemeeting.blur();
                    }
                }
            )
            // Saving function.
            editablemeeting.addEventListener(
                "blur",
                async function (focusinfo) {
                    meetingname = editablemeeting.value; // Update the meeting name with the new name.
                    meetingname = transliterate(meetingname) // Enforce latin alphabet.
                    meetingname = meetingname.trim() // Trim the whitespaces.
                    clickedmeeting.textContent = meetingname;
                    editablemeeting.replaceWith(clickedmeeting);

                    // Send the new meeting name to the server.
                    await fetch("http://localhost:3001/meetings/update", {
                        method: "POST",
                        headers: {"Content-Type": "application/json"}, // Info we are responding is in JSON format.
                        body: JSON.stringify({
                            "name": meetingname,
                            "id": meetingid
                        })
                    })
                }
            )
        }
    }     
)