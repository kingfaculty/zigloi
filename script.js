document.getElementById("ticketForm").addEventListener("submit", function(e){
    e.preventDefault();

    alert("Ticket submitted successfully!");

    this.reset();
});