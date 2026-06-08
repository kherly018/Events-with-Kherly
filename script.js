// Event Data Storage
const eventData = {
    eventType: '',
    eventMode: '',
    timeOfDay: '',
    eventDate: '',
    eventDuration: 0,
    primaryColor: '#667eea',
    secondaryColor: '#764ba2',
    designStyle: '',
    eventMotto: '',
    eventBudget: 0,
    timetable: [],
    decorations: []
};

// Color Suggestions based on Event Type and Time
const colorSuggestions = {
    wedding: {
        daytime: {
            primary: ['#FFB6C1', '#FFC0CB', '#FFB6D9', '#E6B3D9'],
            secondary: ['#FFE4E1', '#FFF0F5', '#FFE4F5', '#F0E6F5']
        },
        night: {
            primary: ['#8B0000', '#DC143C', '#C71585', '#4B0082'],
            secondary: ['#FFB6D9', '#DDA0DD', '#EE82EE', '#9932CC']
        }
    },
    birthday: {
        daytime: {
            primary: ['#FFD700', '#FF6347', '#00CED1', '#32CD32'],
            secondary: ['#FFFFE0', '#FFE4B5', '#E0FFFF', '#F0FFF0']
        },
        night: {
            primary: ['#FF1493', '#00CED1', '#9932CC', '#FF4500'],
            secondary: ['#FFB6D9', '#AFEEEE', '#E6B3FF', '#FFB6A3']
        }
    },
    funeral: {
        daytime: {
            primary: ['#2F4F4F', '#000000', '#404040', '#556B6B'],
            secondary: ['#696969', '#808080', '#A9A9A9', '#C0C0C0']
        },
        night: {
            primary: ['#000000', '#1C1C1C', '#2F4F4F', '#330033'],
            secondary: ['#404040', '#556B6B', '#696969', '#808080']
        }
    },
    party: {
        daytime: {
            primary: ['#FF69B4', '#00FF00', '#0000FF', '#FF6347'],
            secondary: ['#FFB6C1', '#90EE90', '#87CEEB', '#FFB6A3']
        },
        night: {
            primary: ['#FF1493', '#00CED1', '#9932CC', '#FF69B4'],
            secondary: ['#FFB6D9', '#AFEEEE', '#E6B3FF', '#FFB6D9']
        }
    }
};

// Decoration Suggestions
const decorationSuggestions = {
    wedding: {
        outdoor: {
            modern: ['String lights', 'Minimalist arch', 'White drapes', 'Geometric centerpieces'],
            traditional: ['Flower decorations', 'Silk drapes', 'Ornate candles', 'Traditional rugs'],
            rustic: ['Hay bales', 'Wooden signs', 'Mason jars', 'Lanterns'],
            elegant: ['Crystal chandeliers', 'Rose arches', 'Gold accents', 'Fine linens'],
            casual: ['Bunting', 'Paper lanterns', 'Picnic tables', 'Flower crowns']
        },
        indoor: {
            modern: ['LED lights', 'Glass centerpieces', 'White flowers', 'Sleek backdrops'],
            traditional: ['Ornate decorations', 'Silk flowers', 'Gold frames', 'Vintage tables'],
            rustic: ['Wooden tables', 'Mason jar lights', 'Burlap runners', 'Hay decorations'],
            elegant: ['Crystal decorations', 'Silk flowers', 'Candelabras', 'Expensive linens'],
            casual: ['Balloon arches', 'Paper flowers', 'Casual seating', 'Photo booth']
        }
    },
    birthday: {
        outdoor: {
            modern: ['Geometric balloons', 'LED banners', 'Modern signage', 'Colored lighting'],
            traditional: ['Traditional balloons', 'Birthday banner', 'Cake table', 'Streamers'],
            rustic: ['Wooden decorations', 'Lanterns', 'Hay seating', 'Rustic signage'],
            elegant: ['Elegant balloons', 'Gold accents', 'Refined tables', 'Quality flowers'],
            casual: ['Bright balloons', 'Fun banners', 'Casual seating', 'Colorful décor']
        },
        indoor: {
            modern: ['Modern balloons', 'LED decoration', 'Neon signs', 'Clean lines'],
            traditional: ['Classic decorations', 'Balloons', 'Streamers', 'Traditional banner'],
            rustic: ['Wooden elements', 'Burlap decorations', 'Lanterns', 'Natural colors'],
            elegant: ['Elegant balloons', 'Refined centerpieces', 'Quality linens', 'Gold touches'],
            casual: ['Fun balloons', 'Colorful streamers', 'Photo props', 'Party favors']
        }
    },
    funeral: {
        outdoor: {
            modern: ['Simple flowers', 'Memorial stones', 'Candles', 'Respectful banners'],
            traditional: ['White flowers', 'Crosses', 'Black drapes', 'Wreaths'],
            rustic: ['Natural flowers', 'Wooden elements', 'Stone markers', 'Simple decorations'],
            elegant: ['White lilies', 'Gold accents', 'Elegant flowers', 'Refined elements'],
            casual: ['Fresh flowers', 'Memorial items', 'Candles', 'Family photos']
        },
        indoor: {
            modern: ['Minimalist flowers', 'Candles', 'Memorial display', 'Simple layout'],
            traditional: ['White flowers', 'Wreaths', 'Religious symbols', 'Traditional setup'],
            rustic: ['Natural flowers', 'Wooden frames', 'Stone elements', 'Family photos'],
            elegant: ['Premium flowers', 'Elegant arrangement', 'Quality linens', 'Refined décor'],
            casual: ['Fresh flowers', 'Memorial candles', 'Photo display', 'Simple arrangement']
        }
    },
    party: {
        outdoor: {
            modern: ['LED lights', 'Modern balloons', 'Geometric shapes', 'Neon decorations'],
            traditional: ['Classic balloons', 'Bunting', 'Streamers', 'Traditional banner'],
            rustic: ['Lanterns', 'Wooden signs', 'Rustic tables', 'Natural decorations'],
            elegant: ['Elegant lighting', 'Fine decorations', 'Quality centerpieces', 'Gold accents'],
            casual: ['Colorful balloons', 'Fun streamers', 'Casual seating', 'Photo booth']
        },
        indoor: {
            modern: ['Modern LED setup', 'Contemporary balloons', 'Sleek tables', 'Tech-integrated'],
            traditional: ['Classic decorations', 'Balloons', 'Streamers', 'Centerpieces'],
            rustic: ['Wooden tables', 'Burlap elements', 'Lantern lights', 'Natural touches'],
            elegant: ['Elegant setup', 'Fine flowers', 'Quality music setup', 'Refined décor'],
            casual: ['Fun balloons', 'Colorful setup', 'Dancing space', 'Snack stations']
        }
    }
};

// Default Event Mottos
const defaultMottos = {
    wedding: 'Two Hearts, One Love',
    birthday: 'Another Year of Blessings',
    funeral: 'In Loving Memory',
    party: 'Let\'s Celebrate Together'
};

// Timetable Templates (in hours)
const timetableTemplates = {
    wedding: {
        daytime: [
            { time: '10:00', activity: 'Guest Arrival', duration: 30 },
            { time: '10:30', activity: 'Ceremony', duration: 60 },
            { time: '11:30', activity: 'Reception & Drinks', duration: 60 },
            { time: '12:30', activity: 'Lunch', duration: 90 },
            { time: '14:00', activity: 'Entertainment', duration: 60 },
            { time: '15:00', activity: 'Cake Cutting', duration: 30 },
            { time: '15:30', activity: 'Dancing & Farewell', duration: 60 }
        ],
        night: [
            { time: '17:00', activity: 'Guest Arrival', duration: 30 },
            { time: '17:30', activity: 'Ceremony', duration: 60 },
            { time: '18:30', activity: 'Cocktail Hour', duration: 60 },
            { time: '19:30', activity: 'Dinner', duration: 90 },
            { time: '21:00', activity: 'Entertainment & Dancing', duration: 120 },
            { time: '23:00', activity: 'Cake Cutting', duration: 30 },
            { time: '23:30', activity: 'Farewell', duration: 30 }
        ]
    },
    birthday: {
        daytime: [
            { time: '12:00', activity: 'Guest Arrival', duration: 15 },
            { time: '12:15', activity: 'Games & Activities', duration: 60 },
            { time: '13:15', activity: 'Snacks & Drinks', duration: 45 },
            { time: '14:00', activity: 'Cake Cutting', duration: 30 },
            { time: '14:30', activity: 'More Games', duration: 60 },
            { time: '15:30', activity: 'Farewell', duration: 30 }
        ],
        night: [
            { time: '18:00', activity: 'Guest Arrival', duration: 15 },
            { time: '18:15', activity: 'Dinner', duration: 60 },
            { time: '19:15', activity: 'Entertainment', duration: 60 },
            { time: '20:15', activity: 'Cake Cutting', duration: 30 },
            { time: '20:45', activity: 'Dancing & Celebration', duration: 90 },
            { time: '22:15', activity: 'Farewell', duration: 15 }
        ]
    },
    funeral: {
        daytime: [
            { time: '10:00', activity: 'Gathering', duration: 30 },
            { time: '10:30', activity: 'Opening Remarks', duration: 30 },
            { time: '11:00', activity: 'Prayers & Tributes', duration: 90 },
            { time: '12:30', activity: 'Reception & Condolences', duration: 90 },
            { time: '14:00', activity: 'Closing Ceremony', duration: 60 }
        ],
        night: [
            { time: '17:00', activity: 'Gathering', duration: 30 },
            { time: '17:30', activity: 'Opening Remarks', duration: 30 },
            { time: '18:00', activity: 'Prayers & Tributes', duration: 90 },
            { time: '19:30', activity: 'Reception', duration: 90 },
            { time: '21:00', activity: 'Closing Ceremony', duration: 60 }
        ]
    },
    party: {
        daytime: [
            { time: '12:00', activity: 'Guest Arrival', duration: 15 },
            { time: '12:15', activity: 'Icebreakers & Mingling', duration: 45 },
            { time: '13:00', activity: 'Food & Drinks', duration: 60 },
            { time: '14:00', activity: 'Games & Entertainment', duration: 90 },
            { time: '15:30', activity: 'Wind Down', duration: 30 }
        ],
        night: [
            { time: '18:00', activity: 'Guest Arrival', duration: 15 },
            { time: '18:15', activity: 'Appetizers & Drinks', duration: 45 },
            { time: '19:00', activity: 'Dinner', duration: 60 },
            { time: '20:00', activity: 'Dancing & Entertainment', duration: 120 },
            { time: '22:00', activity: 'Closing', duration: 30 }
        ]
    }
};

// Tanzania Market Pricing
const tanzaniaMarketPrices = {
    decorations: {
        basic: 50000,      // TZS per item
        moderate: 150000,
        premium: 350000
    },
    catering: {
        basic: 5000,       // TZS per person
        moderate: 15000,
        premium: 35000
    },
    venue: {
        outdoor: 200000,   // TZS
        indoor: 300000
    },
    entertainment: {
        basic: 100000,
        moderate: 300000,
        premium: 600000
    }
};

// Page Navigation
function goToPage(pageNum) {
    // Validate page 2
    if (pageNum === 3) {
        const type = document.getElementById('eventType').value;
        const mode = document.querySelector('input[name="eventMode"]:checked')?.value;
        const timeOfDay = document.querySelector('input[name="timeOfDay"]:checked')?.value;
        const date = document.getElementById('eventDate').value;
        const duration = document.getElementById('eventDuration').value;

        if (!type || !mode || !timeOfDay || !date || !duration) {
            alert('Please fill all required fields');
            return;
        }

        eventData.eventType = type;
        eventData.eventMode = mode;
        eventData.timeOfDay = timeOfDay;
        eventData.eventDate = date;
        eventData.eventDuration = parseInt(duration);

        updateColorSuggestions();
    }

    // Validate page 3
    if (pageNum === 4) {
        const style = document.getElementById('designStyle').value;
        const budget = document.getElementById('eventBudget').value;

        if (!style || !budget) {
            alert('Please fill all required fields');
            return;
        }

        eventData.designStyle = style;
        eventData.eventBudget = parseInt(budget);
        eventData.primaryColor = document.getElementById('primaryColor').value;
        eventData.secondaryColor = document.getElementById('secondaryColor').value;

        const motto = document.getElementById('eventMotto').value;
        eventData.eventMotto = motto || defaultMottos[eventData.eventType];

        generateTimetable();
    }

    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    // Show selected page
    document.getElementById(`page${pageNum}`).classList.add('active');

    // Scroll to top
    window.scrollTo(0, 0);
}

// Update Event Selection
function updateEventSelection() {
    const type = document.getElementById('eventType').value;
    updateColorSuggestions();
}

// Update Color Suggestions
function updateColorSuggestions() {
    const type = eventData.eventType || document.getElementById('eventType').value;
    const timeOfDay = eventData.timeOfDay || document.querySelector('input[name="timeOfDay"]:checked')?.value;

    if (!type || !timeOfDay) return;

    const suggestions = colorSuggestions[type] && colorSuggestions[type][timeOfDay];
    if (!suggestions) return;

    // Update Primary Color
    const primaryContainer = document.getElementById('primaryColorSuggestions');
    primaryContainer.innerHTML = '';
    suggestions.primary.forEach(color => {
        const box = document.createElement('div');
        box.className = 'color-box';
        box.style.backgroundColor = color;
        box.onclick = () => {
            document.getElementById('primaryColor').value = color;
            document.querySelectorAll('#primaryColorSuggestions .color-box').forEach(b => b.classList.remove('selected'));
            box.classList.add('selected');
        };
        primaryContainer.appendChild(box);
    });

    // Update Secondary Color
    const secondaryContainer = document.getElementById('secondaryColorSuggestions');
    secondaryContainer.innerHTML = '';
    suggestions.secondary.forEach(color => {
        const box = document.createElement('div');
        box.className = 'color-box';
        box.style.backgroundColor = color;
        box.onclick = () => {
            document.getElementById('secondaryColor').value = color;
            document.querySelectorAll('#secondaryColorSuggestions .color-box').forEach(b => b.classList.remove('selected'));
            box.classList.add('selected');
        };
        secondaryContainer.appendChild(box);
    });

    // Set default colors
    if (document.getElementById('primaryColor').value === '#667eea') {
        document.getElementById('primaryColor').value = suggestions.primary[0];
    }
    if (document.getElementById('secondaryColor').value === '#764ba2') {
        document.getElementById('secondaryColor').value = suggestions.secondary[0];
    }

    updateDecorationSuggestions();
}

// Generate Theme
function generateTheme() {
    updateDecorationSuggestions();
    goToPage(4);
}

// Update Decoration Suggestions
function updateDecorationSuggestions() {
    const type = eventData.eventType;
    const mode = eventData.eventMode;
    const style = document.getElementById('designStyle').value;

    if (!type || !mode || !style) return;

    const decorations = decorationSuggestions[type] && 
                       decorationSuggestions[type][mode] && 
                       decorationSuggestions[type][mode][style];

    if (!decorations) return;

    const container = document.getElementById('decorationSuggestions');
    container.innerHTML = '';
    decorations.forEach(deco => {
        const item = document.createElement('div');
        item.className = 'suggestion-item';
        item.textContent = '✓ ' + deco;
        container.appendChild(item);
    });

    eventData.decorations = decorations;
}

// Generate Timetable
function generateTimetable() {
    const type = eventData.eventType;
    const timeOfDay = eventData.timeOfDay;
    const template = timetableTemplates[type] && timetableTemplates[type][timeOfDay];

    if (!template) return;

    eventData.timetable = JSON.parse(JSON.stringify(template));

    renderTimetable();
}

// Render Timetable
function renderTimetable() {
    const container = document.getElementById('timetableContainer');
    
    if (eventData.timetable.length === 0) {
        container.innerHTML = '<p>No activities scheduled yet.</p>';
        return;
    }

    let html = '<table class="timetable-table"><thead><tr><th>Time</th><th>Activity</th><th>Duration (mins)</th><th>Action</th></tr></thead><tbody>';

    eventData.timetable.forEach((item, index) => {
        html += `<tr>
            <td>${item.time}</td>
            <td>${item.activity}</td>
            <td>${item.duration}</td>
            <td><button class="remove-activity" onclick="removeActivity(${index})">Remove</button></td>
        </tr>`;
    });

    html += '</tbody></table>';
    container.innerHTML = html;
}

// Add Custom Activity
function addCustomActivity() {
    const time = document.getElementById('customActivityTime').value;
    const name = document.getElementById('customActivityName').value;
    const duration = document.getElementById('customActivityDuration').value;

    if (!time || !name || !duration) {
        alert('Please fill all fields');
        return;
    }

    eventData.timetable.push({
        time: time,
        activity: name,
        duration: parseInt(duration)
    });

    // Sort by time
    eventData.timetable.sort((a, b) => a.time.localeCompare(b.time));

    document.getElementById('customActivityTime').value = '';
    document.getElementById('customActivityName').value = '';
    document.getElementById('customActivityDuration').value = '';

    renderTimetable();
}

// Remove Activity
function removeActivity(index) {
    eventData.timetable.splice(index, 1);
    renderTimetable();
}

// Generate Summary
function generateSummary() {
    const date = new Date(eventData.eventDate);
    const formattedDate = date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });

    let summaryHTML = `
        <div class="summary-section">
            <h3>📋 Event Information</h3>
            <div class="summary-item">
                <span class="summary-label">Event Type:</span>
                <span class="summary-value">${capitalizeFirst(eventData.eventType)}</span>
            </div>
            <div class="summary-item">
                <span class="summary-label">Date:</span>
                <span class="summary-value">${formattedDate}</span>
            </div>
            <div class="summary-item">
                <span class="summary-label">Duration:</span>
                <span class="summary-value">${eventData.eventDuration} hours</span>
            </div>
            <div class="summary-item">
                <span class="summary-label">Mode:</span>
                <span class="summary-value">${capitalizeFirst(eventData.eventMode)}</span>
            </div>
            <div class="summary-item">
                <span class="summary-label">Time of Day:</span>
                <span class="summary-value">${capitalizeFirst(eventData.timeOfDay)}</span>
            </div>
        </div>

        <div class="summary-section">
            <h3>🎨 Theme & Design</h3>
            <div class="summary-item">
                <span class="summary-label">Motto:</span>
                <span class="summary-value">${eventData.eventMotto}</span>
            </div>
            <div class="summary-item">
                <span class="summary-label">Design Style:</span>
                <span class="summary-value">${capitalizeFirst(eventData.designStyle)}</span>
            </div>
            <div class="summary-item">
                <span class="summary-label">Primary Color:</span>
                <span class="summary-value">
                    <span class="color-display" style="background-color: ${eventData.primaryColor}"></span>
                    ${eventData.primaryColor}
                </span>
            </div>
            <div class="summary-item">
                <span class="summary-label">Secondary Color:</span>
                <span class="summary-value">
                    <span class="color-display" style="background-color: ${eventData.secondaryColor}"></span>
                    ${eventData.secondaryColor}
                </span>
            </div>
        </div>

        <div class="summary-section">
            <h3>💡 Decorations</h3>
            ${eventData.decorations.map(d => `<div class="summary-item"><span>✓ ${d}</span></div>`).join('')}
        </div>

        <div class="summary-section">
            <h3>💰 Budget & Costs</h3>
            <div class="summary-item">
                <span class="summary-label">Total Budget:</span>
                <span class="summary-value">TZS ${eventData.eventBudget.toLocaleString()}</span>
            </div>
            <div class="summary-item">
                <span class="summary-label">Estimated Venue Cost:</span>
                <span class="summary-value">TZS ${(eventData.eventMode === 'outdoor' ? tanzaniaMarketPrices.venue.outdoor : tanzaniaMarketPrices.venue.indoor).toLocaleString()}</span>
            </div>
        </div>

        <div class="summary-section">
            <h3>⏰ Event Schedule</h3>
            <table class="timetable-table">
                <thead>
                    <tr>
                        <th>Time</th>
                        <th>Activity</th>
                        <th>Duration (mins)</th>
                    </tr>
                </thead>
                <tbody>
                    ${eventData.timetable.map(item => `
                        <tr>
                            <td>${item.time}</td>
                            <td>${item.activity}</td>
                            <td>${item.duration}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;

    document.getElementById('summaryContent').innerHTML = summaryHTML;
}

// Page 5 initialization
document.addEventListener('DOMContentLoaded', () => {
    // Initialize color picker with default colors
    document.getElementById('primaryColor').value = eventData.primaryColor;
    document.getElementById('secondaryColor').value = eventData.secondaryColor;
});

// Capitalize First Letter
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Download Summary as PDF-like text
function downloadSummary() {
    generateSummary();
    
    const date = new Date(eventData.eventDate);
    const formattedDate = date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });

    let content = `
=====================================
        EVENT PLANNING SUMMARY
=====================================

📋 EVENT INFORMATION
Event Type: ${capitalizeFirst(eventData.eventType)}
Date: ${formattedDate}
Duration: ${eventData.eventDuration} hours
Mode: ${capitalizeFirst(eventData.eventMode)}
Time of Day: ${capitalizeFirst(eventData.timeOfDay)}

🎨 THEME & DESIGN
Motto: ${eventData.eventMotto}
Design Style: ${capitalizeFirst(eventData.designStyle)}
Primary Color: ${eventData.primaryColor}
Secondary Color: ${eventData.secondaryColor}

💡 DECORATIONS
${eventData.decorations.map(d => `✓ ${d}`).join('\n')}

💰 BUDGET & COSTS
Total Budget: TZS ${eventData.eventBudget.toLocaleString()}
Estimated Venue Cost: TZS ${(eventData.eventMode === 'outdoor' ? tanzaniaMarketPrices.venue.outdoor : tanzaniaMarketPrices.venue.indoor).toLocaleString()}

⏰ EVENT SCHEDULE
${eventData.timetable.map(item => `${item.time} - ${item.activity} (${item.duration} mins)`).join('\n')}

=====================================
Planned with Kherly Events Planning System
=====================================
    `;

    downloadFile(content, 'event-summary.txt');
}

// Download Timetable
function downloadTimetable() {
    let content = `
TIMETABLE FOR ${capitalizeFirst(eventData.eventType).toUpperCase()}
Event Date: ${new Date(eventData.eventDate).toLocaleDateString()}
=====================================

`;

    eventData.timetable.forEach(item => {
        content += `${item.time} - ${item.activity} (${item.duration} minutes)\n`;
    });

    content += `
=====================================
Total Duration: ${eventData.eventDuration} hours
Planned with Kherly Events Planning System
    `;

    downloadFile(content, 'event-timetable.txt');
}

// Download File Helper
function downloadFile(content, filename) {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

// Show Exit Modal
function showExitModal() {
    const isFuneral = eventData.eventType === 'funeral';
    
    if (isFuneral) {
        showFuneralModal();
    } else {
        showCelebrationModal();
    }
}

// Show Celebration Modal
function showCelebrationModal() {
    const modal = document.getElementById('exitModal');
    const modalContent = document.getElementById('modalContent');

    modalContent.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-text">
            <div class="modal-title">🎉 Your Choice, Your Event! 🎉</div>
            <div class="modal-emoji">🐧👑</div>
            <div class="modal-message">
                Planning your event with us is the best choice you made!
            </div>
            <button class="modal-close-btn" onclick="closeExitModal()">Back to Home</button>
        </div>
    `;

    // Set background with gradient and penguins/king julien theme
    modalContent.style.backgroundImage = 'linear-gradient(135deg, rgba(102, 126, 234, 0.8), rgba(118, 75, 162, 0.8)), url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1200 800%22%3E%3Crect width=%221200%22 height=%22800%22 fill=%22%23f0f0f0%22/%3E%3C/svg%3E")';
    modalContent.style.backgroundSize = 'cover';

    modal.classList.add('show');
}

// Show Funeral Modal
function showFuneralModal() {
    const modal = document.getElementById('exitModal');
    const modalContent = document.getElementById('modalContent');

    modalContent.innerHTML = `
        <div class="modal-overlay" style="background: rgba(0, 0, 0, 0.8);"></div>
        <div class="modal-text">
            <div class="modal-title">🕯️ In Loving Memory 🕯️</div>
            <div class="modal-emoji">🕯️</div>
            <div class="modal-message">
                Thank you for planning with us.
                <br><br>
                We honor the memory of your loved one.
            </div>
            <button class="modal-close-btn" onclick="closeExitModal()" style="background: #333; color: white;">Back to Home</button>
        </div>
    `;

    // Set dark background with candles
    modalContent.style.backgroundImage = 'radial-gradient(circle, rgba(255, 215, 0, 0.3), rgba(0, 0, 0, 0.9))';
    modalContent.style.backgroundColor = '#1a1a1a';

    modal.classList.add('show');
}

// Close Exit Modal
function closeExitModal() {
    document.getElementById('exitModal').classList.remove('show');
    goToPage(1);
    // Reset form
    document.querySelector('form')?.reset();
}

// Monitor page 5 when user visits it
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.target.id === 'page5' && mutation.target.classList.contains('active')) {
            generateSummary();
        }
    });
});

observer.observe(document.getElementById('page5') || document.body, { 
    attributes: true, 
    subtree: true 
});

// Initialize when page 5 is shown
document.addEventListener('DOMContentLoaded', () => {
    const page5 = document.getElementById('page5');
    const originalClassList = page5.classList;
    
    const originalAdd = originalClassList.add;
    originalClassList.add = function(...args) {
        originalAdd.apply(this, args);
        if (args.includes('active')) {
            generateSummary();
        }
    };
});