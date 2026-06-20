export function startClock() {
    function updateClock() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const timeString = `${hours}:${minutes}`;
    document.getElementById("clock").textContent = timeString;
    }

updateClock(); // Initial call to display the clock immediately
setInterval(updateClock, 1000); // Update the clock every second
}
