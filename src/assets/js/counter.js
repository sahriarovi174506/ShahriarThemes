// Function to update the counter on your website
async function updateCounter() {
    const res = await fetch('https://api.countapi.xyz/get/sahriarovi/spodge_downloads');
    const data = await res.json();
    document.querySelector('.download_count').textContent = data.value;
}

// On click, increment the counter
document.querySelector('.download_btn').addEventListener('click', async () => {
    await fetch('https://api.countapi.xyz/hit/sahriarovi/spodge_downloads');
    updateCounter();
});

// Load the counter on page load
updateCounter();