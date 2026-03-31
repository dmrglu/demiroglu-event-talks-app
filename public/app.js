document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const searchInput = document.getElementById('categorySearch');
    let allTalks = [];

    // Fetch talks from the API
    const fetchTalks = async () => {
        try {
            const response = await fetch('/api/talks');
            allTalks = await response.json();
            renderSchedule(allTalks);
        } catch (error) {
            console.error('Error fetching talks:', error);
            scheduleContainer.innerHTML = '<div class="error">Failed to load schedule. Please try again later.</div>';
        }
    };

    // Render the schedule with lunch break and transitions
    const renderSchedule = (talks) => {
        scheduleContainer.innerHTML = '';

        if (talks.length === 0) {
            scheduleContainer.innerHTML = '<div class="no-results">No talks found for this category.</div>';
            return;
        }

        talks.forEach((talk, index) => {
            // Create Talk Card
            const talkCard = document.createElement('div');
            talkCard.className = 'talk-card';
            talkCard.innerHTML = `
                <span class="time-slot">${talk.startTime} - ${talk.endTime}</span>
                <h2 class="talk-title">${talk.title}</h2>
                <p class="speakers">By ${talk.speakers.join(' & ')}</p>
                <div class="categories">
                    ${talk.categories.map(cat => `<span class="category-badge">${cat}</span>`).join('')}
                </div>
                <p class="description">${talk.description}</p>
            `;
            scheduleContainer.appendChild(talkCard);

            // Add Transition or Lunch Break after talk (if not the last talk)
            if (index < talks.length - 1) {
                // If this is the 3rd talk (index 2), add lunch break
                if (talk.id === 3) {
                    const lunch = document.createElement('div');
                    lunch.className = 'lunch-break';
                    lunch.innerText = '🍱 Lunch Break (01:20 PM - 02:20 PM)';
                    scheduleContainer.appendChild(lunch);
                } else {
                    const transition = document.createElement('div');
                    transition.className = 'transition';
                    transition.innerText = '10 min transition';
                    scheduleContainer.appendChild(transition);
                }
            }
        });
    };

    // Filter talks based on search input
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredTalks = allTalks.filter(talk => {
            const inTitle = talk.title.toLowerCase().includes(searchTerm);
            const inDescription = talk.description.toLowerCase().includes(searchTerm);
            const inSpeakers = talk.speakers.some(s => s.toLowerCase().includes(searchTerm));
            const inCategories = talk.categories.some(c => c.toLowerCase().includes(searchTerm));
            
            return inTitle || inDescription || inSpeakers || inCategories;
        });
        renderSchedule(filteredTalks);
    });

    fetchTalks();
});
