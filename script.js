// Select DOM elements used by the advice card
const adviceIdEl = document.getElementById('advice-id');
const adviceTextEl = document.getElementById('advice-text');
const newAdviceBtn = document.getElementById('new-advice-btn');

// Fetch and render an advice slip
const getAdvice = async () => {
    if (!adviceIdEl || !adviceTextEl || !newAdviceBtn) return;

    // show loading state
    adviceIdEl.textContent = 'Loading...';
    adviceTextEl.textContent = '';
    newAdviceBtn.disabled = true;

    try {
        // add a cache-busting param to avoid cached responses
        const res = await fetch(`https://api.adviceslip.com/advice?timestamp=${Date.now()}`);
        if (!res.ok) throw new Error(res.statusText || `HTTP ${res.status}`);
        const data = await res.json();

        // render into the card
        adviceIdEl.textContent = `ADVICE #${data.slip.id}`;
        adviceTextEl.textContent = `"${data.slip.advice}"`;

        // add a short fade-in animation class and remove when done so it can be replayed
        adviceTextEl.classList.remove('fade-in');
        adviceIdEl.classList.remove('fade-in');
        // force reflow to restart animation
        // eslint-disable-next-line no-unused-expressions
        adviceTextEl.offsetWidth;
        adviceTextEl.classList.add('fade-in');
        adviceIdEl.classList.add('fade-in');

        const cleanup = (e) => {
            e.currentTarget.classList.remove('fade-in');
            e.currentTarget.removeEventListener('animationend', cleanup);
        };
        adviceTextEl.addEventListener('animationend', cleanup);
        adviceIdEl.addEventListener('animationend', cleanup);
    } catch (err) {
        adviceIdEl.textContent = '';
        adviceTextEl.textContent = `Error: ${err.message}`;
    } finally {
        newAdviceBtn.disabled = false;
    }
};

// wire up button and initial load
newAdviceBtn.addEventListener('click', getAdvice);
getAdvice();