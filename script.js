const createmeetingbutton = document.querySelector("#createmeeting");
const meetingslist = document.querySelector("#meetingslist");

// Load the previous meeting from the server.
async function loadmeetings() {
    let previousmeetings = await fetch("http://localhost:3000/meetings")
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
        console.log(meetingitem)

        await fetch("http://localhost:3000/meetings/new", { // Triggering meeting creation in the server.
            method: "POST", // What kind of response we are sending to server.
            // headers: {"Content-Type": "application/json"}, // Info we are responding is in JSON format.
            body: JSON.stringify(meetingname.textContent), // The info (meeting name) we are responding to the server.
        });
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
        console.log(clickinfo.target.tagName);
        const clickedmeeting = clickinfo.target;
        let meetingname = clickedmeeting.textContent
        const editablemeeting = document.createElement("input"); // creating an editable meeting as an input
        if(clickedmeeting.tagName == "SPAN") {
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
                function (focusinfo) {
                    meetingname = editablemeeting.value; // Update the meeting name with the new name.
                    meetingname = transliterate(meetingname) // Enforce latin alphabet.
                    meetingname = meetingname.trim() // Trim the whitespaces.
                    clickedmeeting.textContent = meetingname;
                    editablemeeting.replaceWith(clickedmeeting);
                }
            )
        }
    }     
)