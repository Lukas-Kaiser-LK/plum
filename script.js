const createmeetingbutton = document.querySelector("#createmeeting");
const meetingslist = document.querySelector("#meetingslist");

// Load the previous meeting from the server.
async function loadmeetings() {
    previousmeetings = await fetch("http://localhost:3000/meetings")
    previousmeetings = await previousmeetings.json();    
    for (const previousmeeting of previousmeetings) { // Creating a loop for seperating previous meetings.
        const meetingitem = document.createElement("li");
        const meetingname = document.createElement("span");
        meetingitem.append(meetingname);
        meetingname.append(previousmeeting);
        meetingslist.append(meetingitem);
    }
}
loadmeetings();

//Create a new meeting item.
let meetingname;
createmeetingbutton.addEventListener(
    "click",
    async function () {
        const meetingitem = document.createElement("li");
        const meetingname = document.createElement("span");
        const today = new Date().toLocaleDateString("us-US",{day: "numeric", month: "long", year: "numeric"});
        meetingname.tabIndex = "0";
        meetingitem.append(meetingname);
        meetingname.textContent = "New Meeting | " + today;
        meetingslist.prepend(meetingitem);
        meetingname.click();

        const answer = await fetch("http://localhost:3000/meetings/new");
        const textanswer = await answer.text();
        console.log(textanswer);
        const previousmeeetings = JSON.parse(textanswer);
        console.log(previousmeeetings);
    }
);

// Shotcut for creating a meeting.
let ntimestamp
let mtimestamp
addEventListener(
    "keydown",
    function (keyinfo) {
        if(keyinfo.target.tagName != "INPUT") { //If user is not curently editing a meeting.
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

//Edit meeting names.
meetingslist.addEventListener(
    "click",
    function (clickinfo) {
        //Enable name editing for the meetings.
        console.log(clickinfo.target.tagName);
        const clickedmeeting = clickinfo.target;
        const editablemeeting = document.createElement("input"); //creating an editable meeting as an input
        if(clickedmeeting.tagName == "SPAN") {
            editablemeeting.value = clickedmeeting.textContent; //the default value of the editable meeting
            clickedmeeting.replaceWith(editablemeeting);
            editablemeeting.focus();
            editablemeeting.select();

        //Save the edited meeting name.
            editablemeeting.addEventListener(
                "keydown",
                function (keyinfo) {
                    if(keyinfo.key == "Escape" || keyinfo.key == "Enter") {
                        editablemeeting.blur();
                    }
                }
            )
            editablemeeting.addEventListener(
                "blur",
                function (focusinfo) {
                    clickedmeeting.textContent = editablemeeting.value;
                    clickedmeeting.textContent = clickedmeeting.textContent.trim();
                    editablemeeting.replaceWith(clickedmeeting);
                }
            )
        }
    }     
)