const today = new Date();
    const weekday = today.toLocaleDateString('en-US', { weekday: 'short' });
    const month   = today.toLocaleDateString('en-US', { month: 'short' });
    const year    = today.toLocaleDateString('en-US', { year: 'numeric' });
    const formattedDate = `${weekday} ${month} ${year}`; // Produces "Tue Jun 2026"

const messages = [
    {
        text: "HI There!",
        user: 'Amando',
        added: formattedDate
    },
    {
        text: 'Hello World',
        user: 'Charles',
        added: formattedDate
    }
]

module.exports = messages