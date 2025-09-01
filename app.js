// Mass Intention Tracking System - Main Application
// Initialize the application when DOM is loaded

document.addEventListener('DOMContentLoaded', function() {
    // Initialize data from localStorage
    MassData.initializeData();
    
    // Initialize the application
    initializeApp();
    
    // Set up event listeners
    setupEventListeners();
    
    // Update dashboard
    updateDashboard();
    
    // Update current date display
    updateCurrentDate();
});

function initializeApp() {
    // Set current date
    const today = new Date();
    MassData.CURRENT_STATE.currentDate = today;

    // Check if we need to initialize data
    const isFirstRun = localStorage.getItem('massTrackerInitialized') !== 'true';
    if (isFirstRun) {
        console.log('First run detected - initializing pre-celebrated masses...');
        MassData.initializePreCelebratedMasses();
        MassData.generatePersonalMasses();
        MassData.ensureMinimumPersonalMasses();
        localStorage.setItem('massTrackerInitialized', 'true');
        MassData.saveData();
        console.log('Initialization complete. Total masses:', MassData.MASS_CELEBRATIONS.length);
    }

    // Update personal mass count for current month
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    MassData.CURRENT_STATE.personalMassesThisMonth = MassData.getPersonalMassCount(currentMonth, currentYear);
    
    // Load priest name from localStorage
    const savedPriestName = localStorage.getItem('priestName');
    if (savedPriestName) {
        document.getElementById('priest-name').textContent = savedPriestName;
        document.getElementById('priest-name-input').value = savedPriestName;
    }
}

function setupEventListeners() {
    // Tab navigation
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            switchTab(tabName);
        });
    });
    
    // Celebrate mass button
    document.getElementById('celebrate-mass').addEventListener('click', celebrateTodaysMass);
    
    // Quick action buttons
    document.getElementById('add-personal-mass').addEventListener('click', showAddMassModal);
    document.getElementById('view-upcoming').addEventListener('click', () => switchTab('calendar'));
    document.getElementById('export-data').addEventListener('click', exportData);
    
    // Calendar navigation
    document.getElementById('prev-month').addEventListener('click', () => navigateCalendar(-1));
    document.getElementById('next-month').addEventListener('click', () => navigateCalendar(1));
    
    // Modal controls and CRUD operations
    document.querySelector('.close').addEventListener('click', closeModal);
    document.getElementById('cancel-mass').addEventListener('click', closeModal);
    document.getElementById('mass-form').addEventListener('submit', handleMassFormSubmit);
    document.getElementById('add-mass-btn').addEventListener('click', showAddMassModal);
    document.getElementById('delete-mass-btn').addEventListener('click', deleteMass);
    document.getElementById('mass-type').addEventListener('change', handleMassTypeChange);

    // CSV Upload functionality
    document.getElementById('bulk-upload-btn').addEventListener('click', showBulkUploadModal);
    document.getElementById('download-template-btn').addEventListener('click', downloadCSVTemplate);
    document.getElementById('export-csv-btn').addEventListener('click', exportAllCSV);
    document.getElementById('csv-file-input').addEventListener('change', handleCSVFileSelect);
    document.getElementById('process-csv-btn').addEventListener('click', processCSVUpload);


    
    // Settings
    document.getElementById('save-priest-name').addEventListener('click', savePriestName);
    document.getElementById('backup-data').addEventListener('click', backupData);
    document.getElementById('restore-data').addEventListener('click', () => {
        document.getElementById('restore-file').click();
    });
    document.getElementById('restore-file').addEventListener('change', restoreData);
    document.getElementById('reinitialize-data').addEventListener('click', reinitializeData);
    
    // Reports
    document.getElementById('generate-annual-report').addEventListener('click', generateAnnualReport);
    document.getElementById('generate-deceased-report').addEventListener('click', generateDeceasedReport);
    
    // Filters
    document.getElementById('year-filter').addEventListener('change', updateMassRecords);
    document.getElementById('month-filter').addEventListener('change', updateMassRecords);
    document.getElementById('search-masses').addEventListener('input', updateMassRecords);

    // Deceased Members
    document.getElementById('deceased-year-filter').addEventListener('change', updateDeceasedTable);
    document.getElementById('deceased-province-filter').addEventListener('change', updateDeceasedTable);
    document.getElementById('deceased-status-filter').addEventListener('change', updateDeceasedTable);
    document.getElementById('search-deceased').addEventListener('input', updateDeceasedTable);
    document.getElementById('schedule-deceased-mass').addEventListener('click', scheduleDeceasedMass);
    document.getElementById('export-deceased-list').addEventListener('click', exportDeceasedList);
}

function updateCurrentDate() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    const formattedDate = now.toLocaleDateString('en-GB', options) + ` (${MassData.formatDateDDMMYYYY(now)})`;
    document.getElementById('current-date').textContent = formattedDate;
}

function switchTab(tabName) {
    // Remove active class from all tabs and content
    document.querySelectorAll('.nav-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Add active class to selected tab and content
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(tabName).classList.add('active');
    
    // Update content based on tab
    switch(tabName) {
        case 'dashboard':
            updateDashboard();
            break;
        case 'calendar':
            updateCalendar();
            break;
        case 'masses':
            updateMassRecords();
            break;
        case 'reports':
            // Reports are generated on demand
            break;
        case 'deceased':
            updateDeceasedTable();
            updateDeceasedStats();
            break;
        case 'settings':
            // Settings are static
            break;
    }
}

function updateDashboard() {
    updateTodaysMass();
    updateMonthlyProgress();
    updateBulkProgress();
    updateRecentActivity();
    updateAlerts();
}

function updateTodaysMass() {
    const todaysMass = MassData.getNextMassToday();
    const todayMassInfo = document.getElementById('today-mass-info');
    
    if (todaysMass.type === 'no_mass') {
        todayMassInfo.innerHTML = `
            <div class="mass-type">No Mass Today</div>
            <div class="mass-details">
                <span class="intention">${todaysMass.reason}</span>
            </div>
        `;
    } else if (todaysMass.type === 'none') {
        todayMassInfo.innerHTML = `
            <div class="mass-type">No Mass Scheduled</div>
            <div class="mass-details">
                <span class="intention">${todaysMass.reason}</span>
            </div>
        `;
    } else {
        const serialDisplay = todaysMass.serialNumber ? `Serial: ${todaysMass.serialNumber}` : '';
        const sourceDisplay = todaysMass.source ? `(${todaysMass.source})` : '';

        todayMassInfo.innerHTML = `
            <div class="mass-type">${capitalizeFirst(todaysMass.type)} Mass ${sourceDisplay}</div>
            <div class="mass-details">
                <span class="serial-number">${serialDisplay}</span>
                <span class="intention">${todaysMass.intention}</span>
            </div>
            <button class="btn btn-primary" id="celebrate-mass">
                <i class="fas fa-check"></i> Mark as Celebrated
            </button>
        `;
        
        // Re-attach event listener
        document.getElementById('celebrate-mass').addEventListener('click', celebrateTodaysMass);
    }
}

function updateMonthlyProgress() {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    // Personal masses progress
    const personalCount = MassData.getPersonalMassCount(currentMonth, currentYear);
    const personalIntentionsThisMonth = MassData.getPersonalIntentionsForMonth(currentMonth);
    const requiredPersonalMasses = Math.max(3, personalIntentionsThisMonth.length);

    const personalProgress = (personalCount / requiredPersonalMasses) * 100;

    document.getElementById('personal-progress').style.width = `${personalProgress}%`;

    // Show breakdown of personal masses
    const birthdayCount = personalIntentionsThisMonth.filter(p => p.category === 'birthday').length;
    const anniversaryCount = personalIntentionsThisMonth.filter(p => p.category === 'anniversary').length;
    const additionalNeeded = Math.max(0, 3 - personalIntentionsThisMonth.length);

    let progressDetail = `${personalCount}/${requiredPersonalMasses}`;
    if (birthdayCount > 0 || anniversaryCount > 0) {
        progressDetail += ` (${birthdayCount}B`;
        if (anniversaryCount > 0) progressDetail += `, ${anniversaryCount}A`;
        if (additionalNeeded > 0) progressDetail += `, +${additionalNeeded}`;
        progressDetail += ')';
    }

    document.getElementById('personal-count').textContent = progressDetail;

    // Fixed date masses progress (simplified - would need more complex logic)
    const fixedCount = 2; // Placeholder
    const fixedProgress = (fixedCount / 4) * 100;

    document.getElementById('fixed-progress').style.width = `${fixedProgress}%`;
    document.getElementById('fixed-count').textContent = `${fixedCount}/4`;
}

function updateBulkProgress() {
    const bulkBatchesContainer = document.getElementById('bulk-batches');
    bulkBatchesContainer.innerHTML = '';
    
    MassData.MASS_RECEIPTS.forEach(batch => {
        if (!batch.isCompleted && batch.remainingMasses < batch.totalMasses) {
            const progress = ((batch.totalMasses - batch.remainingMasses) / batch.totalMasses) * 100;
            
            const batchElement = document.createElement('div');
            batchElement.className = 'progress-item';
            batchElement.innerHTML = `
                <label>${batch.source} - ${batch.date}</label>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
                <span>${batch.totalMasses - batch.remainingMasses}/${batch.totalMasses}</span>
            `;
            
            bulkBatchesContainer.appendChild(batchElement);
        }
    });
    
    if (bulkBatchesContainer.children.length === 0) {
        bulkBatchesContainer.innerHTML = '<p>No active bulk masses</p>';
    }
}

function updateRecentActivity() {
    const recentMasses = MassData.MASS_CELEBRATIONS
        .slice(-5)
        .reverse();
    
    const recentContainer = document.getElementById('recent-masses');
    recentContainer.innerHTML = '';
    
    if (recentMasses.length === 0) {
        recentContainer.innerHTML = '<p>No recent masses</p>';
        return;
    }
    
    recentMasses.forEach(mass => {
        const massDate = new Date(mass.date);
        const massElement = document.createElement('div');
        massElement.className = 'recent-mass-item';
        massElement.innerHTML = `
            <div class="recent-mass-date">${MassData.formatDateDDMMYYYY(massDate)}</div>
            <div class="recent-mass-intention">${mass.intention}</div>
            <div class="recent-mass-type">${capitalizeFirst(mass.type)}</div>
        `;
        recentContainer.appendChild(massElement);
    });
}

function updateAlerts() {
    const alertList = document.getElementById('alert-list');
    const alerts = [];
    
    // Check for overdue personal masses
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const personalCount = MassData.getPersonalMassCount(currentMonth, currentYear);
    
    if (personalCount < 3 && today.getDate() > 25) {
        alerts.push({
            type: 'warning',
            message: `Only ${personalCount}/3 personal masses completed this month`
        });
    }
    
    // Check for upcoming fixed dates
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);
    
    Object.values(MassData.FIXED_DATES).forEach(fixedDate => {
        const fixedDateThisYear = new Date(currentYear, fixedDate.month, fixedDate.day);
        if (fixedDateThisYear >= today && fixedDateThisYear <= nextWeek) {
            alerts.push({
                type: 'info',
                message: `Upcoming: ${fixedDate.intention} on ${MassData.formatDateDDMMYYYY(fixedDateThisYear)}`
            });
        }
    });
    
    alertList.innerHTML = '';
    if (alerts.length === 0) {
        alertList.innerHTML = '<p>No alerts</p>';
    } else {
        alerts.forEach(alert => {
            const alertElement = document.createElement('div');
            alertElement.className = `alert alert-${alert.type}`;
            alertElement.textContent = alert.message;
            alertList.appendChild(alertElement);
        });
    }
}

function celebrateTodaysMass() {
    const todaysMass = MassData.getNextMassToday();
    
    if (todaysMass.type === 'no_mass' || todaysMass.type === 'none') {
        alert('No mass to celebrate today');
        return;
    }
    
    const remarks = prompt('Enter any remarks for this mass (optional):') || '';
    
    try {
        MassData.celebrateMass(todaysMass, remarks);
        alert('Mass celebrated successfully!');
        updateDashboard();
    } catch (error) {
        alert('Error celebrating mass: ' + error.message);
    }
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Calendar Functions
let currentCalendarDate = new Date();

function updateCalendar() {
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();

    // Update calendar title
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                       'July', 'August', 'September', 'October', 'November', 'December'];
    document.getElementById('calendar-title').textContent = `${monthNames[month]} ${year}`;

    // Generate calendar grid
    generateCalendarGrid(year, month);
}

function generateCalendarGrid(year, month) {
    const calendarGrid = document.getElementById('calendar-grid');
    calendarGrid.innerHTML = '';

    // Add day headers
    const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayHeaders.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-day-header';
        dayHeader.textContent = day;
        calendarGrid.appendChild(dayHeader);
    });

    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day other-month';
        calendarGrid.appendChild(emptyDay);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';

        const currentDate = new Date(year, month, day);
        const today = new Date();

        if (currentDate.toDateString() === today.toDateString()) {
            dayElement.classList.add('today');
        }

        // Day number
        const dayNumber = document.createElement('div');
        dayNumber.className = 'day-number';
        dayNumber.textContent = day;
        dayElement.appendChild(dayNumber);

        // Day masses container
        const dayMasses = document.createElement('div');
        dayMasses.className = 'day-masses';

        // Check for masses on this date
        const masses = getMassesForDate(currentDate);
        masses.forEach(mass => {
            const massIndicator = document.createElement('div');
            massIndicator.className = `mass-indicator ${mass.type}`;
            massIndicator.textContent = mass.shortText;
            massIndicator.title = mass.fullText;
            dayMasses.appendChild(massIndicator);
        });

        dayElement.appendChild(dayMasses);
        calendarGrid.appendChild(dayElement);
    }
}

function getMassesForDate(date) {
    const masses = [];

    // Check for Good Friday
    if (MassData.isGoodFriday(date)) {
        masses.push({
            type: 'no-mass',
            shortText: 'No Mass',
            fullText: 'Good Friday - No Mass'
        });
        return masses;
    }

    // Check for fixed dates
    const fixedDate = MassData.isFixedDate(date);
    if (fixedDate) {
        masses.push({
            type: 'fixed-date',
            shortText: 'Fixed',
            fullText: fixedDate.intention
        });
    }

    // Check for personal intentions
    const personalDate = MassData.isPersonalIntentionDate(date);
    if (personalDate) {
        masses.push({
            type: 'personal-mass',
            shortText: 'Personal',
            fullText: personalDate.intention
        });
    }

    // Check for deceased member masses
    const deceasedMemberMass = MassData.getDeceasedMemberMassForDate(date);
    if (deceasedMemberMass) {
        masses.push({
            type: 'deceased-mass',
            shortText: 'Memorial',
            fullText: deceasedMemberMass.intention
        });
    }

    // Check for bulk masses (if no other masses scheduled)
    if (masses.length === 0) {
        const activeBatch = MassData.getActiveBatch();
        if (activeBatch) {
            const receiptDate = new Date(activeBatch.date);
            if (date >= receiptDate) {
                masses.push({
                    type: 'bulk-mass',
                    shortText: activeBatch.source.substring(0, 4),
                    fullText: `${activeBatch.source} Mass #${activeBatch.currentSerial}`
                });
            }
        }
    }

    return masses;
}

function navigateCalendar(direction) {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + direction);
    updateCalendar();
}

// Mass Records Functions
function updateMassRecords() {
    const year = document.getElementById('year-filter').value;
    const month = document.getElementById('month-filter').value;
    const searchTerm = document.getElementById('search-masses').value.toLowerCase();

    let filteredMasses = MassData.MASS_CELEBRATIONS;

    // Filter by year
    if (year) {
        filteredMasses = filteredMasses.filter(mass => {
            const massDate = new Date(mass.date);
            return massDate.getFullYear().toString() === year;
        });
    }

    // Filter by month
    if (month !== '') {
        filteredMasses = filteredMasses.filter(mass => {
            const massDate = new Date(mass.date);
            return massDate.getMonth().toString() === month;
        });
    }

    // Filter by search term
    if (searchTerm) {
        filteredMasses = filteredMasses.filter(mass =>
            mass.intention.toLowerCase().includes(searchTerm) ||
            mass.type.toLowerCase().includes(searchTerm) ||
            (mass.remarks && mass.remarks.toLowerCase().includes(searchTerm))
        );
    }

    // Sort by date (newest first)
    filteredMasses.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Update table
    const tableBody = document.getElementById('masses-table-body');
    tableBody.innerHTML = '';

    filteredMasses.forEach(mass => {
        const row = document.createElement('tr');
        const massDate = new Date(mass.date);
        const receiptDate = mass.batchId ? MassData.MASS_RECEIPTS.find(b => b.id === mass.batchId)?.date : null;

        row.innerHTML = `
            <td>${MassData.formatDateDDMMYYYY(massDate)}</td>
            <td>${mass.serialNumber || '-'}</td>
            <td>${receiptDate ? MassData.formatDateDDMMYYYY(new Date(receiptDate)) : '-'}</td>
            <td>${mass.source || 'Personal'}</td>
            <td>${mass.intention}</td>
            <td>${mass.remarks || '-'}</td>
            <td>
                <button class="btn btn-primary btn-sm" onclick="showEditMassModal('${mass.id}')" title="Edit Mass">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-danger btn-sm" onclick="deleteMassFromTable('${mass.id}')" title="Delete Mass">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;

        tableBody.appendChild(row);
    });

    if (filteredMasses.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = '<td colspan="7" style="text-align: center;">No masses found</td>';
        tableBody.appendChild(row);
    }
}

// Modal Functions
function showAddMassModal() {
    resetMassForm();
    document.getElementById('modal-title').textContent = 'Add New Mass';
    document.getElementById('delete-mass-btn').style.display = 'none';
    const today = new Date();
    document.getElementById('mass-date').value = MassData.formatDateDDMMYYYY(today);
    populateFormDropdowns();
    document.getElementById('mass-modal').style.display = 'block';
}

function showEditMassModal(massId) {
    const mass = MassData.MASS_CELEBRATIONS.find(m => m.id === massId);
    if (!mass) {
        alert('Mass not found!');
        return;
    }

    resetMassForm();
    document.getElementById('modal-title').textContent = 'Edit Mass';
    document.getElementById('delete-mass-btn').style.display = 'inline-block';

    // Populate form with mass data
    document.getElementById('mass-id').value = mass.id;
    document.getElementById('mass-date').value = MassData.formatDateDDMMYYYY(new Date(mass.date));
    document.getElementById('mass-type').value = mass.type;
    document.getElementById('mass-intention').value = mass.intention;
    document.getElementById('mass-remarks').value = mass.remarks || '';

    if (mass.serialNumber) {
        document.getElementById('mass-serial').value = mass.serialNumber;
    }
    if (mass.batchId) {
        document.getElementById('mass-batch').value = mass.batchId;
    }
    if (mass.member) {
        document.getElementById('deceased-member').value = mass.member.name;
    }

    populateFormDropdowns();
    handleMassTypeChange(); // Show/hide relevant fields
    document.getElementById('mass-modal').style.display = 'block';
}

function resetMassForm() {
    document.getElementById('mass-form').reset();
    document.getElementById('mass-id').value = '';
    document.getElementById('serial-number-group').style.display = 'none';
    document.getElementById('batch-group').style.display = 'none';
    document.getElementById('deceased-member-group').style.display = 'none';
}

function populateFormDropdowns() {
    // Populate batch dropdown
    const batchSelect = document.getElementById('mass-batch');
    batchSelect.innerHTML = '<option value="">Select Batch</option>';
    MassData.MASS_RECEIPTS.forEach(batch => {
        const option = document.createElement('option');
        option.value = batch.id;
        option.textContent = `${batch.source} - ${MassData.formatDateDDMMYYYY(new Date(batch.date))} (${batch.remainingMasses} remaining)`;
        batchSelect.appendChild(option);
    });

    // Populate deceased member dropdown
    const deceasedSelect = document.getElementById('deceased-member');
    deceasedSelect.innerHTML = '<option value="">Select Deceased Member</option>';
    MassData.getAllDeceasedMembers().forEach(member => {
        const option = document.createElement('option');
        option.value = member.name;
        option.textContent = `${member.name} (${MassData.formatDateDDMMYYYY(new Date(member.deathDate))})`;
        deceasedSelect.appendChild(option);
    });
}

function handleMassTypeChange() {
    const massType = document.getElementById('mass-type').value;
    const serialGroup = document.getElementById('serial-number-group');
    const batchGroup = document.getElementById('batch-group');
    const deceasedGroup = document.getElementById('deceased-member-group');

    // Hide all conditional fields first
    serialGroup.style.display = 'none';
    batchGroup.style.display = 'none';
    deceasedGroup.style.display = 'none';

    // Show relevant fields based on mass type
    if (massType === 'bulk') {
        serialGroup.style.display = 'block';
        batchGroup.style.display = 'block';
    } else if (massType === 'deceased') {
        deceasedGroup.style.display = 'block';
    }
}

function closeModal() {
    document.getElementById('mass-modal').style.display = 'none';
    document.getElementById('bulk-upload-modal').style.display = 'none';
    document.getElementById('mass-form').reset();
}

function handleMassFormSubmit(event) {
    event.preventDefault();

    try {
        const massId = document.getElementById('mass-id').value;
        const dateStr = document.getElementById('mass-date').value;
        const massType = document.getElementById('mass-type').value;
        const intention = document.getElementById('mass-intention').value;
        const remarks = document.getElementById('mass-remarks').value;

        // Parse DD-MM-YYYY date
        const massDate = MassData.parseDateDDMMYYYY(dateStr);

        const massData = {
            date: massDate,
            type: massType,
            intention: intention,
            remarks: remarks || '',
            serialNumber: null,
            batchId: null,
            source: null,
            member: null
        };

        // Handle bulk mass specific fields
        if (massType === 'bulk') {
            const serialNumber = document.getElementById('mass-serial').value;
            const batchId = document.getElementById('mass-batch').value;

            if (serialNumber) massData.serialNumber = parseInt(serialNumber);
            if (batchId) {
                massData.batchId = batchId;
                const batch = MassData.MASS_RECEIPTS.find(b => b.id === batchId);
                if (batch) massData.source = batch.source;
            }
        }

        // Handle deceased mass specific fields
        if (massType === 'deceased') {
            const memberName = document.getElementById('deceased-member').value;
            if (memberName) {
                const member = MassData.getDeceasedMemberByName(memberName);
                if (member) massData.member = member;
            }
        }

        if (massId) {
            // Edit existing mass
            updateExistingMass(massId, massData);
        } else {
            // Add new mass
            MassData.celebrateMass(massData, massData.remarks);
        }

        closeModal();
        updateDashboard();
        updateMassRecords();
        if (document.querySelector('.tab-content.active')?.id === 'deceased') {
            updateDeceasedTable();
            updateDeceasedStats();
        }

        alert(massId ? 'Mass updated successfully!' : 'Mass added successfully!');
    } catch (error) {
        alert('Error saving mass: ' + error.message);
    }
}

function updateExistingMass(massId, newMassData) {
    const massIndex = MassData.MASS_CELEBRATIONS.findIndex(m => m.id === massId);
    if (massIndex === -1) {
        throw new Error('Mass not found');
    }

    // Update the mass record
    const updatedMass = {
        ...MassData.MASS_CELEBRATIONS[massIndex],
        date: newMassData.date.toISOString().split('T')[0],
        type: newMassData.type,
        intention: newMassData.intention,
        remarks: newMassData.remarks,
        serialNumber: newMassData.serialNumber,
        batchId: newMassData.batchId,
        source: newMassData.source,
        member: newMassData.member,
        celebratedAt: newMassData.date
    };

    MassData.MASS_CELEBRATIONS[massIndex] = updatedMass;
    MassData.saveData();
}

function deleteMass() {
    const massId = document.getElementById('mass-id').value;
    if (!massId) return;

    if (confirm('Are you sure you want to delete this mass? This action cannot be undone.')) {
        const massIndex = MassData.MASS_CELEBRATIONS.findIndex(m => m.id === massId);
        if (massIndex !== -1) {
            MassData.MASS_CELEBRATIONS.splice(massIndex, 1);
            MassData.saveData();

            closeModal();
            updateDashboard();
            updateMassRecords();
            if (document.querySelector('.tab-content.active')?.id === 'deceased') {
                updateDeceasedTable();
                updateDeceasedStats();
            }

            alert('Mass deleted successfully!');
        } else {
            alert('Mass not found!');
        }
    }
}

// Settings Functions
function savePriestName() {
    const priestName = document.getElementById('priest-name-input').value.trim();
    if (priestName) {
        localStorage.setItem('priestName', priestName);
        document.getElementById('priest-name').textContent = priestName;
        alert('Priest name saved successfully!');
    }
}

function backupData() {
    const data = {
        massCelebrations: MassData.MASS_CELEBRATIONS,
        massReceipts: MassData.MASS_RECEIPTS,
        currentState: MassData.CURRENT_STATE,
        exportDate: new Date().toISOString()
    };

    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `mass-tracking-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
}

function restoreData(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);

            if (confirm('This will replace all current data. Are you sure?')) {
                MassData.MASS_CELEBRATIONS = data.massCelebrations || [];

                if (data.massReceipts) {
                    data.massReceipts.forEach(backupBatch => {
                        const currentBatch = MassData.MASS_RECEIPTS.find(b => b.id === backupBatch.id);
                        if (currentBatch) {
                            Object.assign(currentBatch, backupBatch);
                        }
                    });
                }

                if (data.currentState) {
                    Object.assign(MassData.CURRENT_STATE, data.currentState);
                }

                MassData.saveData();
                alert('Data restored successfully!');
                location.reload();
            }
        } catch (error) {
            alert('Error restoring data: ' + error.message);
        }
    };
    reader.readAsText(file);
}

function exportData() {
    backupData();
}

function reinitializeData() {
    if (confirm('This will clear all current data and reload pre-celebrated masses and personal intentions. Are you sure?')) {
        try {
            // Clear existing data
            MassData.MASS_CELEBRATIONS.length = 0;

            // Reset initialization flag
            localStorage.removeItem('massTrackerInitialized');

            // Reinitialize
            console.log('Reinitializing data...');
            MassData.initializePreCelebratedMasses();
            MassData.generatePersonalMasses();
            MassData.ensureMinimumPersonalMasses();
            localStorage.setItem('massTrackerInitialized', 'true');
            MassData.saveData();

            console.log('Reinitialization complete. Total masses:', MassData.MASS_CELEBRATIONS.length);

            // Update UI
            updateDashboard();
            updateMassRecords();
            if (document.querySelector('.tab-content.active')?.id === 'deceased') {
                updateDeceasedTable();
                updateDeceasedStats();
            }

            alert(`Data reinitialized successfully! Loaded ${MassData.MASS_CELEBRATIONS.length} masses.`);
        } catch (error) {
            alert('Error reinitializing data: ' + error.message);
            console.error('Reinitialization error:', error);
        }
    }
}

// Report Functions
function generateAnnualReport() {
    const year = document.getElementById('report-year').value;
    const reportOutput = document.getElementById('report-output');

    const yearMasses = MassData.MASS_CELEBRATIONS.filter(mass => {
        const massDate = new Date(mass.date);
        return massDate.getFullYear().toString() === year;
    });

    // Group masses by type
    const massByType = {
        personal: yearMasses.filter(m => m.type === 'personal'),
        fixed: yearMasses.filter(m => m.type === 'fixed'),
        bulk: yearMasses.filter(m => m.type === 'bulk'),
        deceased: yearMasses.filter(m => m.type === 'deceased')
    };

    // Group personal masses by month
    const personalByMonth = {};
    for (let month = 0; month < 12; month++) {
        personalByMonth[month] = massByType.personal.filter(m => {
            const massDate = new Date(m.date);
            return massDate.getMonth() === month;
        }).length;
    }

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                       'July', 'August', 'September', 'October', 'November', 'December'];

    let reportHtml = `
        <h2>Annual Mass Report - ${year}</h2>
        <div class="report-section">
            <h3>Summary</h3>
            <table class="report-table">
                <tr><td>Total Masses Celebrated:</td><td>${yearMasses.length}</td></tr>
                <tr><td>Personal Masses:</td><td>${massByType.personal.length}</td></tr>
                <tr><td>Fixed Date Masses:</td><td>${massByType.fixed.length}</td></tr>
                <tr><td>Bulk Masses:</td><td>${massByType.bulk.length}</td></tr>
                <tr><td>Deceased Member Masses:</td><td>${massByType.deceased.length}</td></tr>
            </table>
        </div>

        <div class="report-section">
            <h3>Personal Masses by Month</h3>
            <table class="report-table">
                <thead>
                    <tr><th>Month</th><th>Count</th><th>Status</th></tr>
                </thead>
                <tbody>
    `;

    for (let month = 0; month < 12; month++) {
        const count = personalByMonth[month];
        const status = count >= 3 ? '✓ Complete' : count > 0 ? '⚠ Partial' : '✗ None';
        reportHtml += `<tr><td>${monthNames[month]}</td><td>${count}/3</td><td>${status}</td></tr>`;
    }

    reportHtml += `
                </tbody>
            </table>
        </div>
    `;

    reportOutput.innerHTML = reportHtml;
}

function generateDeceasedReport() {
    const reportOutput = document.getElementById('report-output');
    const currentYear = new Date().getFullYear();

    const deceasedMasses = MassData.MASS_CELEBRATIONS.filter(mass => mass.type === 'deceased');
    const deceasedThisYear = MassData.getDeceasedMemberForYear(currentYear);
    const allDeceased = MassData.getAllDeceasedMembers();
    const deceasedCounts = MassData.getDeceasedMembersCount();

    let reportHtml = `
        <h2>Deceased Members Mass Report</h2>

        <div class="report-section">
            <h3>Summary by Year</h3>
            <table class="report-table">
                <thead>
                    <tr><th>Year</th><th>Deceased Members</th><th>Masses Celebrated</th><th>Pending</th></tr>
                </thead>
                <tbody>
    `;

    // Generate summary for each year
    Object.keys(deceasedCounts).sort().forEach(year => {
        const yearDeceased = MassData.getDeceasedMemberForYear(parseInt(year));
        const yearMasses = deceasedMasses.filter(mass => {
            const massDate = new Date(mass.date);
            return massDate.getFullYear() === parseInt(year);
        });

        const celebrated = yearMasses.length;
        const total = yearDeceased.length;
        const pending = total - celebrated;

        reportHtml += `
            <tr>
                <td>${year}</td>
                <td>${total}</td>
                <td>${celebrated}</td>
                <td>${pending}</td>
            </tr>
        `;
    });

    reportHtml += `
                </tbody>
            </table>
        </div>

        <div class="report-section">
            <h3>Deceased Members ${currentYear}</h3>
            <table class="report-table">
                <thead>
                    <tr><th>S.No</th><th>Name</th><th>Death Date</th><th>Province</th><th>Mass Celebrated</th><th>Date Celebrated</th></tr>
                </thead>
                <tbody>
    `;

    deceasedThisYear.forEach(member => {
        const massForMember = deceasedMasses.find(mass =>
            mass.intention.includes(member.name) &&
            new Date(mass.date).getFullYear() === currentYear
        );

        const status = massForMember ? '✓ Yes' : '✗ Pending';
        const dateCelebrated = massForMember ? MassData.formatDateDDMMYYYY(new Date(massForMember.date)) : '-';

        reportHtml += `
            <tr>
                <td>${member.sno}</td>
                <td>${member.name}</td>
                <td>${MassData.formatDateDDMMYYYY(new Date(member.deathDate))}</td>
                <td>${member.province}</td>
                <td>${status}</td>
                <td>${dateCelebrated}</td>
            </tr>
        `;
    });

    reportHtml += `
                </tbody>
            </table>
        </div>

        <div class="report-section">
            <h3>All Deceased Members (2016-2024)</h3>
            <p><strong>Total Deceased Members:</strong> ${allDeceased.length}</p>
            <p><strong>Total Memorial Masses Celebrated:</strong> ${deceasedMasses.length}</p>
            <table class="report-table">
                <thead>
                    <tr><th>S.No</th><th>Name</th><th>Death Date</th><th>Province</th><th>Memorial Mass Status</th></tr>
                </thead>
                <tbody>
    `;

    allDeceased.forEach(member => {
        const massForMember = deceasedMasses.find(mass =>
            mass.intention.includes(member.name)
        );

        const status = massForMember ? '✓ Celebrated' : '✗ Pending';

        reportHtml += `
            <tr>
                <td>${member.sno}</td>
                <td>${member.name}</td>
                <td>${MassData.formatDateDDMMYYYY(new Date(member.deathDate))}</td>
                <td>${member.province}</td>
                <td>${status}</td>
            </tr>
        `;
    });

    reportHtml += `
                </tbody>
            </table>
        </div>
    `;

    reportOutput.innerHTML = reportHtml;
}

// Initialize calendar when switching to calendar tab
function initializeCalendar() {
    currentCalendarDate = new Date();
    updateCalendar();
}

// Deceased Members Functions
function updateDeceasedStats() {
    const allDeceased = MassData.getAllDeceasedMembers();
    const deceasedMasses = MassData.MASS_CELEBRATIONS.filter(mass => mass.type === 'deceased');

    document.getElementById('total-deceased').textContent = allDeceased.length;
    document.getElementById('masses-celebrated').textContent = deceasedMasses.length;
    document.getElementById('masses-pending').textContent = allDeceased.length - deceasedMasses.length;
}

function updateDeceasedTable() {
    const year = document.getElementById('deceased-year-filter').value;
    const province = document.getElementById('deceased-province-filter').value;
    const status = document.getElementById('deceased-status-filter').value;
    const searchTerm = document.getElementById('search-deceased').value.toLowerCase();

    let filteredDeceased = MassData.getAllDeceasedMembers();
    const deceasedMasses = MassData.MASS_CELEBRATIONS.filter(mass => mass.type === 'deceased');

    // Filter by year
    if (year) {
        filteredDeceased = filteredDeceased.filter(member => member.year.toString() === year);
    }

    // Filter by province
    if (province) {
        filteredDeceased = filteredDeceased.filter(member => member.province === province);
    }

    // Filter by search term
    if (searchTerm) {
        filteredDeceased = filteredDeceased.filter(member =>
            member.name.toLowerCase().includes(searchTerm)
        );
    }

    // Filter by status
    if (status) {
        filteredDeceased = filteredDeceased.filter(member => {
            const massForMember = deceasedMasses.find(mass =>
                mass.intention.includes(member.name)
            );

            if (status === 'celebrated') {
                return massForMember !== undefined;
            } else if (status === 'pending') {
                return massForMember === undefined;
            }
            return true;
        });
    }

    // Sort by serial number
    filteredDeceased.sort((a, b) => a.sno - b.sno);

    // Update table
    const tableBody = document.getElementById('deceased-table-body');
    tableBody.innerHTML = '';

    filteredDeceased.forEach(member => {
        const massForMember = deceasedMasses.find(mass =>
            mass.intention.includes(member.name)
        );

        const status = massForMember ? 'celebrated' : 'pending';
        const statusText = massForMember ? '✓ Celebrated' : '✗ Pending';
        const dateCelebrated = massForMember ? MassData.formatDateDDMMYYYY(new Date(massForMember.date)) : '-';

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${member.sno}</td>
            <td>${member.name}</td>
            <td>${MassData.formatDateDDMMYYYY(new Date(member.deathDate))}</td>
            <td>${member.province}</td>
            <td class="status-${status}">${statusText}</td>
            <td>${dateCelebrated}</td>
            <td>
                ${!massForMember ? `
                    <button class="btn btn-primary btn-sm" onclick="celebrateDeceasedMass('${member.name}')">
                        <i class="fas fa-plus"></i> Schedule Mass
                    </button>
                ` : `
                    <button class="btn btn-secondary btn-sm" onclick="viewDeceasedMass('${member.name}')">
                        <i class="fas fa-eye"></i> View Mass
                    </button>
                `}
            </td>
        `;

        tableBody.appendChild(row);
    });

    if (filteredDeceased.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = '<td colspan="7" style="text-align: center;">No deceased members found</td>';
        tableBody.appendChild(row);
    }
}

function scheduleDeceasedMass() {
    const allDeceased = MassData.getAllDeceasedMembers();
    const deceasedMasses = MassData.MASS_CELEBRATIONS.filter(mass => mass.type === 'deceased');

    // Find uncelebrated deceased members
    const uncelebrated = allDeceased.filter(member => {
        const massForMember = deceasedMasses.find(mass =>
            mass.intention.includes(member.name)
        );
        return !massForMember;
    });

    if (uncelebrated.length === 0) {
        alert('All deceased members have memorial masses celebrated!');
        return;
    }

    // Show modal or prompt for scheduling
    const memberNames = uncelebrated.map(m => `${m.sno}. ${m.name} (${m.year})`).join('\n');
    const selectedIndex = prompt(`Select a deceased member for memorial mass:\n\n${memberNames}\n\nEnter the serial number:`);

    if (selectedIndex) {
        const member = uncelebrated.find(m => m.sno.toString() === selectedIndex.trim());
        if (member) {
            celebrateDeceasedMass(member.name);
        } else {
            alert('Invalid selection. Please try again.');
        }
    }
}

function celebrateDeceasedMass(memberName) {
    const member = MassData.getDeceasedMemberByName(memberName);
    if (!member) {
        alert('Deceased member not found!');
        return;
    }

    const today = new Date();
    const defaultDate = MassData.formatDateDDMMYYYY(today);
    const dateInput = prompt(`Enter the date for the memorial mass (DD-MM-YYYY):`, defaultDate);
    if (!dateInput) return;

    try {
        const massDate = MassData.parseDateDDMMYYYY(dateInput);
        const remarks = prompt('Enter any remarks for this memorial mass (optional):') || `Memorial Mass for ${member.name}`;

        const massData = {
            date: massDate,
            type: 'deceased',
            intention: `${member.name} - Memorial Mass`,
            member: member,
            serialNumber: null,
            batchId: null,
            source: null
        };

        MassData.celebrateMass(massData, remarks);
        alert(`Memorial mass for ${member.name} scheduled successfully for ${dateInput}!`);
        updateDeceasedTable();
        updateDeceasedStats();
        updateDashboard();
    } catch (error) {
        alert('Error scheduling memorial mass: ' + error.message + '\nPlease use DD-MM-YYYY format.');
    }
}

function viewDeceasedMass(memberName) {
    const deceasedMasses = MassData.MASS_CELEBRATIONS.filter(mass => mass.type === 'deceased');
    const massForMember = deceasedMasses.find(mass =>
        mass.intention.includes(memberName)
    );

    if (massForMember) {
        const massDate = MassData.formatDateDDMMYYYY(new Date(massForMember.date));
        alert(`Memorial Mass Details:\n\nName: ${memberName}\nDate Celebrated: ${massDate}\nIntention: ${massForMember.intention}\nRemarks: ${massForMember.remarks || 'None'}`);
    } else {
        alert('No memorial mass found for this member.');
    }
}

function exportDeceasedList() {
    const allDeceased = MassData.getAllDeceasedMembers();
    const deceasedMasses = MassData.MASS_CELEBRATIONS.filter(mass => mass.type === 'deceased');

    let csvContent = 'S.No,Name,Death Date,Province,Memorial Mass Status,Date Celebrated\n';

    allDeceased.forEach(member => {
        const massForMember = deceasedMasses.find(mass =>
            mass.intention.includes(member.name)
        );

        const status = massForMember ? 'Celebrated' : 'Pending';
        const dateCelebrated = massForMember ? MassData.formatDateDDMMYYYY(new Date(massForMember.date)) : '';
        const deathDate = MassData.formatDateDDMMYYYY(new Date(member.deathDate));

        csvContent += `${member.sno},"${member.name}","${deathDate}","${member.province}","${status}","${dateCelebrated}"\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    const today = MassData.formatDateDDMMYYYY(new Date()).replace(/-/g, '');
    link.download = `deceased-members-list-${today}.csv`;
    link.click();
}

// CSV Upload Functions
function showBulkUploadModal() {
    document.getElementById('bulk-upload-modal').style.display = 'block';
    document.getElementById('file-info').innerHTML = '';
    document.getElementById('upload-results').innerHTML = '';
    document.getElementById('process-csv-btn').disabled = true;
}

function closeBulkUploadModal() {
    document.getElementById('bulk-upload-modal').style.display = 'none';
}

function downloadCSVTemplate() {
    const csvContent = `Date,Type,Intention,Serial Number,Batch ID,Deceased Member Name,Remarks
15-01-2024,personal,Gladwin's Birthday Mass,,,,"Birthday celebration"
16-01-2024,bulk,Intentions of the Province,299,batch_2024_01,,"Province Mass"
17-01-2024,deceased,Fr. John Doe - Memorial Mass,,,Fr. John Doe,"Memorial Mass"
18-01-2024,fixed,SFS Feast Day Mass,,,,"Fixed Date Mass"
19-01-2024,no_mass,Good Friday - No Mass,,,,"Good Friday"`;

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    const today = MassData.formatDateDDMMYYYY(new Date()).replace(/-/g, '');
    link.download = `mass-tracking-template-${today}.csv`;
    link.click();
}

function exportAllCSV() {
    let csvContent = 'Date,Type,Intention,Serial Number,Batch ID,Deceased Member Name,Remarks\n';

    MassData.MASS_CELEBRATIONS.forEach(mass => {
        const massDate = MassData.formatDateDDMMYYYY(new Date(mass.date));
        const serialNumber = mass.serialNumber || '';
        const batchId = mass.batchId || '';
        const memberName = mass.member ? mass.member.name : '';
        const remarks = (mass.remarks || '').replace(/"/g, '""'); // Escape quotes

        csvContent += `"${massDate}","${mass.type}","${mass.intention}","${serialNumber}","${batchId}","${memberName}","${remarks}"\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    const today = MassData.formatDateDDMMYYYY(new Date()).replace(/-/g, '');
    link.download = `all-masses-export-${today}.csv`;
    link.click();
}

function handleCSVFileSelect(event) {
    const file = event.target.files[0];
    const fileInfo = document.getElementById('file-info');
    const processBtn = document.getElementById('process-csv-btn');

    if (file) {
        fileInfo.innerHTML = `
            <strong>Selected File:</strong> ${file.name}<br>
            <strong>Size:</strong> ${(file.size / 1024).toFixed(2)} KB<br>
            <strong>Type:</strong> ${file.type}
        `;
        processBtn.disabled = false;
    } else {
        fileInfo.innerHTML = '';
        processBtn.disabled = true;
    }
}

function processCSVUpload() {
    const fileInput = document.getElementById('csv-file-input');
    const file = fileInput.files[0];
    const resultsDiv = document.getElementById('upload-results');

    if (!file) {
        alert('Please select a CSV file first.');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const csvText = e.target.result;
            const results = parseAndImportCSV(csvText);

            resultsDiv.innerHTML = `
                <h4>Import Results:</h4>
                <p><strong>Total Rows Processed:</strong> ${results.totalRows}</p>
                <p><strong>Successfully Imported:</strong> ${results.successCount}</p>
                <p><strong>Errors:</strong> ${results.errorCount}</p>
                ${results.errors.length > 0 ? `
                    <h5>Error Details:</h5>
                    <ul>
                        ${results.errors.map(error => `<li>Row ${error.row}: ${error.message}</li>`).join('')}
                    </ul>
                ` : ''}
            `;

            if (results.successCount > 0) {
                MassData.saveData();
                updateDashboard();
                updateMassRecords();
                if (document.querySelector('.tab-content.active')?.id === 'deceased') {
                    updateDeceasedTable();
                    updateDeceasedStats();
                }
            }

        } catch (error) {
            resultsDiv.innerHTML = `<p style="color: red;"><strong>Error:</strong> ${error.message}</p>`;
        }
    };

    reader.readAsText(file);
}

function parseAndImportCSV(csvText) {
    const lines = csvText.split('\n');
    const results = {
        totalRows: 0,
        successCount: 0,
        errorCount: 0,
        errors: []
    };

    // Skip header row
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        results.totalRows++;

        try {
            const row = parseCSVRow(line);
            if (row.length < 3) {
                throw new Error('Insufficient columns (minimum: Date, Type, Intention)');
            }

            const [dateStr, type, intention, serialNumber, batchId, memberName, remarks] = row;

            // Validate and parse date
            const massDate = MassData.parseDateDDMMYYYY(dateStr);

            // Create mass object
            const massData = {
                id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
                date: massDate.toISOString().split('T')[0],
                type: type.toLowerCase(),
                intention: intention,
                serialNumber: serialNumber ? parseInt(serialNumber) : null,
                batchId: batchId || null,
                source: null,
                member: null,
                remarks: remarks || '',
                celebratedAt: massDate
            };

            // Handle batch source
            if (batchId) {
                const batch = MassData.MASS_RECEIPTS.find(b => b.id === batchId);
                if (batch) {
                    massData.source = batch.source;
                }
            }

            // Handle deceased member
            if (memberName) {
                const member = MassData.getDeceasedMemberByName(memberName);
                if (member) {
                    massData.member = member;
                }
            }

            // Check for duplicates
            const existingMass = MassData.MASS_CELEBRATIONS.find(m => {
                const mDate = new Date(m.date);
                return mDate.toDateString() === massDate.toDateString() &&
                       m.intention === intention;
            });

            if (existingMass) {
                throw new Error('Duplicate mass found (same date and intention)');
            }

            // Add to celebrations
            MassData.MASS_CELEBRATIONS.push(massData);
            results.successCount++;

        } catch (error) {
            results.errorCount++;
            results.errors.push({
                row: i + 1,
                message: error.message
            });
        }
    }

    return results;
}

function parseCSVRow(line) {
    const result = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];

        if (char === '"') {
            if (inQuotes && line[i + 1] === '"') {
                current += '"';
                i++; // Skip next quote
            } else {
                inQuotes = !inQuotes;
            }
        } else if (char === ',' && !inQuotes) {
            result.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }

    result.push(current.trim());
    return result;
}

function deleteMassFromTable(massId) {
    const mass = MassData.MASS_CELEBRATIONS.find(m => m.id === massId);
    if (!mass) {
        alert('Mass not found!');
        return;
    }

    const massDate = MassData.formatDateDDMMYYYY(new Date(mass.date));
    const confirmMessage = `Are you sure you want to delete this mass?\n\nDate: ${massDate}\nType: ${mass.type}\nIntention: ${mass.intention}\n\nThis action cannot be undone.`;

    if (confirm(confirmMessage)) {
        const massIndex = MassData.MASS_CELEBRATIONS.findIndex(m => m.id === massId);
        if (massIndex !== -1) {
            MassData.MASS_CELEBRATIONS.splice(massIndex, 1);
            MassData.saveData();

            updateDashboard();
            updateMassRecords();
            if (document.querySelector('.tab-content.active')?.id === 'deceased') {
                updateDeceasedTable();
                updateDeceasedStats();
            }

            alert('Mass deleted successfully!');
        }
    }
}

// Bulk Mass Management Functions
function updateBulkManagementTab() {
    updateBulkSummary();
    updateBulkBatchesDisplay();
    updateCurrentMonthBulkSummary();
}

function updateBulkSummary() {
    const allBatches = MassData.getAllBatchesStatus();
    const activeBatch = MassData.getActiveBatch();
    const totalRemaining = allBatches.reduce((sum, batch) => sum + batch.remainingMasses, 0);

    document.getElementById('total-bulk-batches').textContent = allBatches.length;
    document.getElementById('active-batch-name').textContent = activeBatch ?
        MassData.getBatchDisplayName(activeBatch) : 'None';
    document.getElementById('total-bulk-remaining').textContent = totalRemaining;
}

function updateBulkBatchesDisplay() {
    const yearFilter = document.getElementById('bulk-year-filter').value;
    const sourceFilter = document.getElementById('bulk-source-filter').value;
    const statusFilter = document.getElementById('bulk-status-filter').value;

    let batches = MassData.getAllBatchesStatus();

    // Apply filters
    if (yearFilter) {
        batches = batches.filter(batch => batch.year.toString() === yearFilter);
    }
    if (sourceFilter) {
        batches = batches.filter(batch => batch.source === sourceFilter);
    }
    if (statusFilter) {
        batches = batches.filter(batch => {
            if (statusFilter === 'active') return batch.progress.isActive;
            if (statusFilter === 'completed') return batch.progress.isCompleted;
            if (statusFilter === 'pending') return !batch.progress.isCompleted && !batch.progress.isActive;
            return true;
        });
    }

    const batchesGrid = document.getElementById('batches-grid');
    batchesGrid.innerHTML = '';

    batches.forEach(batch => {
        const batchCard = createBatchCard(batch);
        batchesGrid.appendChild(batchCard);
    });
}

function createBatchCard(batch) {
    const card = document.createElement('div');
    card.className = `batch-card ${batch.progress.isActive ? 'active' : ''} ${batch.progress.isCompleted ? 'completed' : ''}`;

    const sourceClass = batch.source.toLowerCase();
    const statusText = batch.progress.isActive ? 'ACTIVE' :
                      batch.progress.isCompleted ? 'COMPLETED' : 'PENDING';

    card.innerHTML = `
        <div class="batch-header ${sourceClass}">
            <div class="batch-title">${MassData.getBatchDisplayName(batch)}</div>
            <div class="batch-subtitle">Received: ${MassData.formatDateDDMMYYYY(new Date(batch.date))}</div>
            <div class="batch-status">${statusText}</div>
        </div>
        <div class="batch-body">
            <div class="batch-progress">
                <div class="batch-progress-bar">
                    <div class="batch-progress-fill ${batch.progress.isCompleted ? 'completed' : ''}"
                         style="width: ${batch.progress.percentage}%"></div>
                </div>
                <div style="text-align: center; font-size: 0.9rem; color: #7f8c8d;">
                    ${batch.progress.percentage}% Complete
                </div>
            </div>
            <div class="batch-stats">
                <div class="batch-stat">
                    <div class="batch-stat-number">${batch.progress.celebrated}</div>
                    <div class="batch-stat-label">Celebrated</div>
                </div>
                <div class="batch-stat">
                    <div class="batch-stat-number">${batch.progress.remaining}</div>
                    <div class="batch-stat-label">Remaining</div>
                </div>
            </div>
            <div class="batch-actions">
                ${!batch.progress.isActive && !batch.progress.isCompleted ? `
                    <button class="btn btn-primary btn-sm" onclick="activateBatch('${batch.id}')">
                        <i class="fas fa-play"></i> Activate
                    </button>
                ` : ''}
                <button class="btn btn-info btn-sm" onclick="viewBatchDetails('${batch.id}')">
                    <i class="fas fa-eye"></i> Details
                </button>
                ${batch.progress.remaining > 0 ? `
                    <button class="btn btn-secondary btn-sm" onclick="editBatch('${batch.id}')">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                ` : ''}
            </div>
        </div>
    `;

    return card;
}

function updateCurrentMonthBulkSummary() {
    const currentMonthMasses = MassData.getCurrentMonthBulkMasses();
    const summaryDiv = document.getElementById('month-bulk-summary');

    if (currentMonthMasses.length === 0) {
        summaryDiv.innerHTML = '<p>No bulk masses celebrated this month.</p>';
        return;
    }

    // Group by batch
    const batchGroups = {};
    currentMonthMasses.forEach(mass => {
        if (!batchGroups[mass.batchId]) {
            batchGroups[mass.batchId] = [];
        }
        batchGroups[mass.batchId].push(mass);
    });

    let summaryHtml = '<div class="month-bulk-grid">';

    Object.keys(batchGroups).forEach(batchId => {
        const masses = batchGroups[batchId];
        const batch = MassData.MASS_RECEIPTS.find(b => b.id === batchId);
        const batchName = batch ? MassData.getBatchDisplayName(batch) : batchId;

        summaryHtml += `
            <div class="month-bulk-item">
                <div class="month-bulk-batch">${batchName}</div>
                <div class="month-bulk-count">${masses.length} masses celebrated</div>
            </div>
        `;
    });

    summaryHtml += '</div>';
    summaryDiv.innerHTML = summaryHtml;
}

function showAddBulkBatchModal() {
    document.getElementById('bulk-batch-modal').style.display = 'block';
    const today = new Date();
    document.getElementById('batch-reception-date').value = MassData.formatDateDDMMYYYY(today);
}

function closeBulkBatchModal() {
    document.getElementById('bulk-batch-modal').style.display = 'none';
    document.getElementById('bulk-batch-form').reset();
}

function handleAddBulkBatch(event) {
    event.preventDefault();

    try {
        const receptionDate = MassData.parseDateDDMMYYYY(document.getElementById('batch-reception-date').value);
        const source = document.getElementById('batch-source').value;
        const totalMasses = parseInt(document.getElementById('batch-total-masses').value);
        const description = document.getElementById('batch-description').value;

        // Generate batch ID
        const year = receptionDate.getFullYear();
        const existingBatchesThisYear = MassData.getBatchesByYear(year);
        const sequence = existingBatchesThisYear.length + 1;
        const batchId = `batch_${year}_${sequence.toString().padStart(2, '0')}`;

        // Calculate reception order
        const allBatches = MassData.MASS_RECEIPTS;
        const maxOrder = Math.max(...allBatches.map(b => b.receptionOrder), 0);

        // Generate batch ID
        const year = receptionDate.getFullYear();
        const existingBatchesThisYear = MassData.MASS_RECEIPTS.filter(batch => batch.year === year);
        const sequence = existingBatchesThisYear.length + 1;
        const batchId = `batch_${year}_${sequence.toString().padStart(2, '0')}`;

        // Generate next batch letter (I, J, K, etc.)
        const allBatches = MassData.MASS_RECEIPTS;
        const usedLetters = allBatches.map(b => b.batchLetter || b.batchCode).filter(Boolean);
        let nextLetter = 'I'; // Start from I since A-H are used
        while (usedLetters.includes(nextLetter)) {
            nextLetter = String.fromCharCode(nextLetter.charCodeAt(0) + 1);
        }

        // Create new batch
        const newBatch = {
            id: batchId,
            date: receptionDate.toISOString().split('T')[0],
            source: source,
            totalMasses: totalMasses,
            currentSerial: totalMasses,
            remainingMasses: totalMasses,
            isActive: false,
            isCompleted: false,
            description: description || `${source} Intentions - ${MassData.formatDateDDMMYYYY(receptionDate)}`,
            receptionOrder: maxOrder + 1,
            year: year,
            sequence: sequence,
            batchLetter: nextLetter,
            batchCode: nextLetter,
            shortName: `Batch ${nextLetter} (${source} ${year})`
        };

        // Add to MASS_RECEIPTS
        MassData.MASS_RECEIPTS.push(newBatch);

        // Sort by reception order
        MassData.MASS_RECEIPTS.sort((a, b) => a.receptionOrder - b.receptionOrder);

        MassData.saveData();
        closeBulkBatchModal();
        updateBulkManagementTab();
        updateDashboard();

        alert(`New bulk batch added successfully!\n\nBatch ID: ${batchId}\nTotal Masses: ${totalMasses}\nSource: ${source}`);

    } catch (error) {
        alert('Error adding bulk batch: ' + error.message);
    }
}

function showSwitchBatchModal() {
    const availableBatches = MassData.MASS_RECEIPTS.filter(batch =>
        !batch.isCompleted && batch.remainingMasses > 0
    );

    if (availableBatches.length === 0) {
        alert('No available batches to switch to. All batches are completed.');
        return;
    }

    const batchSelection = document.getElementById('batch-selection');
    batchSelection.innerHTML = '';

    availableBatches.forEach(batch => {
        const option = document.createElement('div');
        option.className = 'batch-option';
        option.onclick = () => selectBatchForSwitch(batch.id, option);

        const progress = MassData.getBatchProgress(batch.id);
        const isActive = batch === MassData.getActiveBatch();

        option.innerHTML = `
            <div class="batch-option-title">
                ${MassData.getBatchDisplayName(batch)} ${isActive ? '(Currently Active)' : ''}
            </div>
            <div class="batch-option-details">
                ${progress.celebrated}/${batch.totalMasses} masses celebrated (${progress.percentage}% complete)<br>
                Reception Order: #${batch.receptionOrder}
            </div>
        `;

        if (isActive) {
            option.classList.add('selected');
        }

        batchSelection.appendChild(option);
    });

    document.getElementById('switch-batch-modal').style.display = 'block';
}

function closeSwitchBatchModal() {
    document.getElementById('switch-batch-modal').style.display = 'none';
}

function selectBatchForSwitch(batchId, optionElement) {
    // Remove previous selection
    document.querySelectorAll('.batch-option').forEach(opt => opt.classList.remove('selected'));

    // Select current option
    optionElement.classList.add('selected');

    // Switch to this batch
    const batch = MassData.MASS_RECEIPTS.find(b => b.id === batchId);
    if (batch) {
        // Deactivate current batch
        const currentActive = MassData.getActiveBatch();
        if (currentActive) {
            currentActive.isActive = false;
        }

        // Activate selected batch
        batch.isActive = true;

        MassData.saveData();
        closeSwitchBatchModal();
        updateBulkManagementTab();
        updateDashboard();

        alert(`Switched to batch: ${MassData.getBatchDisplayName(batch)}`);
    }
}

function activateBatch(batchId) {
    const batch = MassData.MASS_RECEIPTS.find(b => b.id === batchId);
    if (!batch) {
        alert('Batch not found!');
        return;
    }

    if (confirm(`Activate batch: ${MassData.getBatchDisplayName(batch)}?\n\nThis will deactivate the current batch and start celebrating masses from this batch.`)) {
        // Deactivate current batch
        const currentActive = MassData.getActiveBatch();
        if (currentActive) {
            currentActive.isActive = false;
        }

        // Activate selected batch
        batch.isActive = true;

        MassData.saveData();
        updateBulkManagementTab();
        updateDashboard();

        alert(`Activated batch: ${MassData.getBatchDisplayName(batch)}`);
    }
}

function viewBatchDetails(batchId) {
    const batch = MassData.MASS_RECEIPTS.find(b => b.id === batchId);
    if (!batch) {
        alert('Batch not found!');
        return;
    }

    const progress = MassData.getBatchProgress(batchId);
    const receptionDate = MassData.formatDateDDMMYYYY(new Date(batch.date));

    const details = `
Batch Details:

ID: ${batch.id}
Description: ${batch.description}
Source: ${batch.source}
Reception Date: ${receptionDate}
Reception Order: #${batch.receptionOrder}

Progress:
Total Masses: ${batch.totalMasses}
Celebrated: ${progress.celebrated}
Remaining: ${progress.remaining}
Completion: ${progress.percentage}%

Status: ${progress.isActive ? 'Currently Active' : progress.isCompleted ? 'Completed' : 'Pending'}
Current Serial: ${batch.currentSerial}
    `;

    alert(details);
}

function editBatch(batchId) {
    // For now, just show details. Can be enhanced later
    viewBatchDetails(batchId);
}

function generateBulkProgressReport() {
    // Switch to reports tab and generate bulk progress report
    switchTab('reports');

    const reportOutput = document.getElementById('report-output');
    const allBatches = MassData.getAllBatchesStatus();

    let reportHtml = `
        <h2>Bulk Mass Progress Report</h2>
        <div class="report-section">
            <h3>Overall Summary</h3>
            <table class="report-table">
                <thead>
                    <tr><th>Metric</th><th>Value</th></tr>
                </thead>
                <tbody>
                    <tr><td>Total Batches</td><td>${allBatches.length}</td></tr>
                    <tr><td>Completed Batches</td><td>${allBatches.filter(b => b.progress.isCompleted).length}</td></tr>
                    <tr><td>Active Batch</td><td>${allBatches.find(b => b.progress.isActive)?.description || 'None'}</td></tr>
                    <tr><td>Total Masses Received</td><td>${allBatches.reduce((sum, b) => sum + b.totalMasses, 0)}</td></tr>
                    <tr><td>Total Masses Celebrated</td><td>${allBatches.reduce((sum, b) => sum + b.progress.celebrated, 0)}</td></tr>
                    <tr><td>Total Masses Remaining</td><td>${allBatches.reduce((sum, b) => sum + b.progress.remaining, 0)}</td></tr>
                </tbody>
            </table>
        </div>

        <div class="report-section">
            <h3>Batch Details</h3>
            <table class="report-table">
                <thead>
                    <tr><th>Order</th><th>Batch</th><th>Source</th><th>Reception Date</th><th>Total</th><th>Celebrated</th><th>Remaining</th><th>Progress</th><th>Status</th></tr>
                </thead>
                <tbody>
    `;

    allBatches.forEach(batch => {
        const receptionDate = MassData.formatDateDDMMYYYY(new Date(batch.date));
        const status = batch.progress.isActive ? 'Active' :
                      batch.progress.isCompleted ? 'Completed' : 'Pending';

        reportHtml += `
            <tr>
                <td>#${batch.receptionOrder}</td>
                <td>${MassData.getBatchDisplayName(batch)}</td>
                <td>${batch.source}</td>
                <td>${receptionDate}</td>
                <td>${batch.totalMasses}</td>
                <td>${batch.progress.celebrated}</td>
                <td>${batch.progress.remaining}</td>
                <td>${batch.progress.percentage}%</td>
                <td>${status}</td>
            </tr>
        `;
    });

    reportHtml += `
                </tbody>
            </table>
        </div>
    `;

    reportOutput.innerHTML = reportHtml;
}
