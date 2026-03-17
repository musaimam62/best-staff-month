// ===== Best Staff of the Month - AI Powered Application =====

// ===== Application State =====
const appState = {
    currentUser: null,
    userRole: null, // 'superadmin', 'deptadmin', 'staff'
    isLoggedIn: false,
    userPoints: 150,
    deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    
    // Users/Admins
    users: [
        { id: 1, username: 'admin', password: 'admin123', role: 'superadmin', name: 'Super Admin' },
        { id: 2, username: 'dept', password: 'dept123', role: 'deptadmin', departmentId: 1, name: 'Marketing Admin' },
        { id: 3, username: 'sales', password: 'sales123', role: 'deptadmin', departmentId: 3, name: 'Sales Admin' }
    ],
    
    departments: [
        { id: 1, name: 'Marketing', code: 'MKT', head: 'John Smith', staffCount: 12, wins: 3 },
        { id: 2, name: 'Engineering', code: 'ENG', head: 'Lisa Chen', staffCount: 18, wins: 5 },
        { id: 3, name: 'Sales', code: 'SAL', head: 'Mike Johnson', staffCount: 15, wins: 4 },
        { id: 4, name: 'Customer Support', code: 'CS', head: 'Sarah Davis', staffCount: 10, wins: 2 },
        { id: 5, name: 'Human Resources', code: 'HR', head: 'Tom Wilson', staffCount: 8, wins: 2 },
        { id: 6, name: 'Finance', code: 'FIN', head: 'Amy Brown', staffCount: 6, wins: 1 },
        { id: 7, name: 'Operations', code: 'OPS', head: 'Chris Lee', staffCount: 7, wins: 1 },
        { id: 8, name: 'Information Technology', code: 'IT', head: 'David Park', staffCount: 5, wins: 0 }
    ],
    staff: [
        { id: 1, name: 'Sarah Johnson', department: 'Marketing', departmentId: 1, avatar: '👩‍💼', email: 'sarah@company.com', wins: 3, nominations: 12, points: 450, status: 'active' },
        { id: 2, name: 'Michael Chen', department: 'Engineering', departmentId: 2, avatar: '👨‍💻', email: 'michael@company.com', wins: 5, nominations: 18, points: 720, status: 'active' },
        { id: 3, name: 'Emily Rodriguez', department: 'Sales', departmentId: 3, avatar: '👩‍💼', email: 'emily@company.com', wins: 4, nominations: 15, points: 580, status: 'active' },
        { id: 4, name: 'David Kim', department: 'Customer Support', departmentId: 4, avatar: '👨‍💼', email: 'david@company.com', wins: 2, nominations: 10, points: 320, status: 'active' },
        { id: 5, name: 'Jessica Williams', department: 'Human Resources', departmentId: 5, avatar: '👩‍💼', email: 'jessica@company.com', wins: 2, nominations: 8, points: 280, status: 'active' },
        { id: 6, name: 'Robert Taylor', department: 'Finance', departmentId: 6, avatar: '👨‍💼', email: 'robert@company.com', wins: 1, nominations: 6, points: 180, status: 'active' },
        { id: 7, name: 'Amanda Foster', department: 'Operations', departmentId: 7, avatar: '👩‍💼', email: 'amanda@company.com', wins: 1, nominations: 7, points: 200, status: 'active' },
        { id: 8, name: 'James Wilson', department: 'Information Technology', departmentId: 8, avatar: '👨‍💻', email: 'james@company.com', wins: 0, nominations: 5, points: 90, status: 'active' }
    ],
    
    currentLoggedInUser: { id: 1, name: 'Sarah Johnson', department: 'Marketing', avatar: '👩‍💼' },
    candidates: [],
    votes: [],
    votesRemaining: 3,
    history: [
        { month: 'February 2026', staffId: 3, name: 'Emily Rodriguez', department: 'Sales', votes: 45 },
        { month: 'January 2026', staffId: 2, name: 'Michael Chen', department: 'Engineering', votes: 52 },
        { month: 'December 2025', staffId: 5, name: 'Jessica Williams', department: 'Human Resources', votes: 38 },
        { month: 'November 2025', staffId: 1, name: 'Sarah Johnson', department: 'Marketing', votes: 41 },
        { month: 'October 2025', staffId: 4, name: 'David Kim', department: 'Customer Support', votes: 36 }
    ],
    winner: null,
    leaderboard: []
};

// ===== AI Utilities (Simulated AI) =====
const AI = {
    // Analyze text and provide enhancement suggestions
    enhanceNomination: (text, category) => {
        const enhancements = {
            teamwork: [
                "Exceptional collaboration skills that elevate the entire team's performance. Consistently goes above and beyond to support colleagues and ensure project success.",
                "Demonstrated outstanding teamwork by bridging gaps between departments and fostering a collaborative environment that drives results.",
                "Your ability to work seamlessly with team members across all levels has significantly improved our department's productivity and morale."
            ],
            innovation: [
                "Introduced groundbreaking solutions that have transformed our workflow efficiency and saved significant resources.",
                "Creative problem-solving skills that have resulted in patent-worthy ideas and measurable business improvements.",
                "Your innovative approach to challenges has inspired the entire team to think outside the box and embrace new technologies."
            ],
            leadership: [
                "Outstanding leadership that has guided the team through complex projects with exceptional results and minimal stress.",
                "Mentored junior staff members while driving strategic initiatives that have positioned our company for continued success.",
                "Your ability to lead by example and empower others has created a positive ripple effect throughout the organization."
            ],
            dedication: [
                "Unwavering commitment to excellence that sets a standard for all team members to aspire to.",
                "Consistently goes above and beyond expectations, often working extra hours to ensure tasks are completed on time.",
                "Your dedication to both personal growth and organizational goals serves as an inspiration to everyone around you."
            ],
            excellence: [
                "Delivered exceptional results that exceeded all performance metrics and set new benchmarks for the team.",
                "Quality of work consistently surpasses expectations, demonstrating mastery of required skills and beyond.",
                "Your pursuit of excellence has elevated the entire department's performance standards."
            ]
        };
        
        const categoryEnhancements = enhancements[category] || enhancements.dedication;
        return categoryEnhancements[Math.floor(Math.random() * categoryEnhancements.length)];
    },

    // Analyze sentiment of text
    analyzeSentiment: (text) => {
        const positiveWords = ['excellent', 'outstanding', 'amazing', 'exceptional', 'great', 'wonderful', 'fantastic', 'brilliant', 'superb', 'remarkable'];
        const textLower = text.toLowerCase();
        let score = 0;
        
        positiveWords.forEach(word => {
            if (textLower.includes(word)) score += 20;
        });
        
        if (score > 60) return { sentiment: 'Very Positive', score: Math.min(score, 100), color: '#10b981' };
        if (score > 30) return { sentiment: 'Positive', score: Math.min(score, 100), color: '#34d399' };
        if (score > 10) return { sentiment: 'Neutral', score: Math.min(score, 100), color: '#f59e0b' };
        return { sentiment: 'Neutral', score: Math.min(30, 100), color: '#64748b' };
    },

    // Extract keywords from text
    extractKeywords: (text) => {
        const keywords = ['leadership', 'teamwork', 'innovation', 'dedication', 'excellence', 'performance', 'collaboration', 'results', 'success', 'growth'];
        const found = keywords.filter(k => text.toLowerCase().includes(k));
        return found.length > 0 ? found : ['contribution', 'achievement'];
    },

    // Calculate impact score
    calculateImpact: (text, category) => {
        const baseScore = Math.min(text.length / 5, 40);
        const categoryBonus = {
            teamwork: 15,
            innovation: 20,
            leadership: 18,
            dedication: 12,
            excellence: 16
        };
        return Math.min(baseScore + (categoryBonus[category] || 10), 100);
    },

    // Generate celebration message
    generateCelebrationMessage: (name, category) => {
        const messages = [
            `🎉 Congratulations to ${name}! Your outstanding ${category} has made a lasting impact on our team!`,
            `🌟 ${name} - your exceptional work continues to inspire us all! A well-deserved recognition!`,
            `🏆 ${name} exemplifies what it means to go above and beyond. Thank you for your incredible contribution!`,
            `✨ ${name}'s dedication and hard work have truly set a new standard for excellence!`
        ];
        return messages[Math.floor(Math.random() * messages.length)];
    },

    // AI Recommendation for voting
    getRecommendation: (candidates) => {
        if (candidates.length === 0) return null;
        return candidates.reduce((prev, current) => 
            (current.aiScore || 0) > (prev.aiScore || 0) ? current : prev
        );
    },

    // Generate AI insights
    generateInsight: (candidates) => {
        const departments = {};
        candidates.forEach(c => {
            const staff = appState.staff.find(s => s.id === c.staffId);
            if (staff) {
                departments[staff.department] = (departments[staff.department] || 0) + 1;
            }
        });
        
        const topDept = Object.entries(departments).sort((a, b) => b[1] - a[1])[0];
        
        if (topDept) {
            return `This month, ${topDept[0]} department has ${topDept[1]} nomination${topDept[1] > 1 ? 's' : ''}, showing strong peer recognition!`;
        }
        return "Nominations are being analyzed. Check back for AI-generated insights!";
    }
};

// ===== DOM Elements =====
const elements = {
    loginPage: document.getElementById('loginPage'),
    mainApp: document.getElementById('mainApp'),
    loginUsername: document.getElementById('loginUsername'),
    loginPassword: document.getElementById('loginPassword'),
    loginDeptSelect: document.getElementById('loginDeptSelect'),
    deptSelectGroup: document.getElementById('deptSelectGroup'),
    loginBtn: document.getElementById('loginBtn'),
    loginInfo: document.getElementById('loginInfo'),
    adminControls: document.getElementById('adminControls'),
    userInfo: document.getElementById('userInfo'),
    loggedInUser: document.getElementById('loggedInUser'),
    logoutBtn: document.getElementById('logoutBtn'),
    staffManagementSection: document.getElementById('staffManagementSection'),
    deptAdminSection: document.getElementById('deptAdminSection'),
    staffTableBody: document.getElementById('staffTableBody'),
    deptAdminsTableBody: document.getElementById('deptAdminsTableBody'),
    newStaffDept: document.getElementById('newStaffDept'),
    newDeptAdminDept: document.getElementById('newDeptAdminDept'),
    tabButtons: document.querySelectorAll('.tab-btn'),
    tabContents: document.querySelectorAll('.tab-content'),
    staffSelect: document.getElementById('staffSelect'),
    selfNominate: document.getElementById('selfNominate'),
    nominationReason: document.getElementById('nominationReason'),
    aiEnhanceBtn: document.getElementById('aiEnhanceBtn'),
    aiSuggestion: document.getElementById('aiSuggestion'),
    aiSuggestionText: document.getElementById('aiSuggestionText'),
    useSuggestionBtn: document.getElementById('useSuggestionBtn'),
    submitNomination: document.getElementById('submitNomination'),
    impactScore: document.getElementById('impactScore'),
    impactValue: document.getElementById('impactValue'),
    sentimentValue: document.getElementById('sentimentValue'),
    keywords: document.getElementById('keywords'),
    candidatesGrid: document.getElementById('candidatesGrid'),
    aiInsight: document.getElementById('aiInsight'),
    votingGrid: document.getElementById('votingGrid'),
    votesRemaining: document.getElementById('votesRemaining'),
    aiRecommendation: document.getElementById('aiRecommendation'),
    winnerCard: document.getElementById('winnerCard'),
    winnerName: document.getElementById('winnerName'),
    winnerDepartment: document.getElementById('winnerDepartment'),
    voteCount: document.getElementById('voteCount'),
    nominationCount: document.getElementById('nominationCount'),
    aiScore: document.getElementById('aiScore'),
    certName: document.getElementById('certName'),
    certMonth: document.getElementById('certMonth'),
    aiCelebrationMessage: document.getElementById('aiCelebrationMessage'),
    historyGrid: document.getElementById('historyGrid'),
    yearFilter: document.getElementById('yearFilter'),
    mostWins: document.getElementById('mostWins'),
    topDepartment: document.getElementById('topDepartment'),
    avgTenure: document.getElementById('avgTenure'),
    toastContainer: document.getElementById('toastContainer'),
    confettiCanvas: document.getElementById('confettiCanvas'),
    leaderboardBody: document.getElementById('leaderboardBody')
};

// ===== Initialize Application =====
function init() {
    // Check if already logged in (from sessionStorage)
    const savedUser = sessionStorage.getItem('currentUser');
    if (savedUser) {
        const user = JSON.parse(savedUser);
        appState.currentUser = user;
        appState.userRole = user.role;
        appState.isLoggedIn = true;
        showMainApp();
    } else {
        showLoginPage();
    }
    
    setupEventListeners();
    setupLoginListeners();
    
    // Check for hash in URL on page load (only if logged in)
    if (appState.isLoggedIn && window.location.hash) {
        handleHashChange();
    } else if (appState.isLoggedIn) {
        switchTab('nominate');
    }
    
    updateAIAnalysis();
    renderCandidates();
    renderVotingCards();
    renderHistory();
    updateAnalytics();
    renderLeaderboard();
    renderDepartments();
    updateDepartmentStats();
    populateDepartmentDropdowns();
    renderStaffTable();
    renderDeptAdminsTable();
    
    // Initialize floating particles
    initParticles();
    
    // Add keyboard hints
    showKeyboardHints();
    
    // Start countdown timer
    startCountdown();
    
    // Update user points display
    updatePointsDisplay();
}

// ===== Show Login Page =====
function showLoginPage() {
    elements.loginPage.style.display = 'flex';
    elements.mainApp.style.display = 'none';
}

// ===== Show Main App =====
function showMainApp() {
    elements.loginPage.style.display = 'none';
    elements.mainApp.style.display = 'block';
    
    setCurrentMonth();
    
    // Show/hide admin controls based on role
    if (appState.userRole === 'superadmin') {
        elements.adminControls.style.display = 'flex';
        elements.userInfo.style.display = 'flex';
        elements.staffManagementSection.style.display = 'block';
        elements.deptAdminSection.style.display = 'block';
    } else if (appState.userRole === 'deptadmin') {
        elements.adminControls.style.display = 'flex';
        elements.userInfo.style.display = 'flex';
        elements.staffManagementSection.style.display = 'block';
        elements.deptAdminSection.style.display = 'none';
    } else {
        elements.adminControls.style.display = 'none';
        elements.userInfo.style.display = 'flex';
        elements.staffManagementSection.style.display = 'none';
        elements.deptAdminSection.style.display = 'none';
    }
    
    // Update user info
    elements.loggedInUser.textContent = `${appState.currentUser.name} (${appState.currentUser.role})`;
}

// ===== Setup Login Listeners =====
function setupLoginListeners() {
    // Role switcher
    document.querySelectorAll('.role-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const role = btn.dataset.role;
            if (role === 'deptadmin') {
                elements.deptSelectGroup.style.display = 'block';
            } else {
                elements.deptSelectGroup.style.display = 'none';
            }
        });
    });
    
    // Login button
    elements.loginBtn.addEventListener('click', handleLogin);
    
    // Logout button
    elements.logoutBtn.addEventListener('click', handleLogout);
}

// ===== Handle Login =====
function handleLogin() {
    const username = elements.loginUsername.value.trim();
    const password = elements.loginPassword.value.trim();
    const role = document.querySelector('.role-btn.active').dataset.role;
    const selectedDept = elements.loginDeptSelect.value;
    
    if (!username || !password) {
        showToast('Please enter username and password', 'error');
        return;
    }
    
    // Find user
    let user = appState.users.find(u => u.username === username && u.password === password);
    
    if (!user) {
        // For demo, create a temporary user
        if (role === 'staff') {
            user = { id: 99, username, password, role: 'staff', name: username };
        } else {
            showToast('Invalid credentials!', 'error');
            return;
        }
    }
    
    // Verify role
    if (user.role !== role) {
        showToast(`Please select ${user.role === 'superadmin' ? 'Superadmin' : 'Department Admin'} role`, 'error');
        return;
    }
    
    // Set current user
    appState.currentUser = user;
    appState.userRole = user.role;
    appState.isLoggedIn = true;
    
    // Save to session
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    
    showToast(`Welcome, ${user.name}!`, 'success');
    showMainApp();
    
    // Clear form
    elements.loginUsername.value = '';
    elements.loginPassword.value = '';
}

// ===== Handle Logout =====
function handleLogout() {
    appState.currentUser = null;
    appState.userRole = null;
    appState.isLoggedIn = false;
    
    sessionStorage.removeItem('currentUser');
    
    showToast('Logged out successfully', 'info');
    showLoginPage();
}

// ===== Populate Department Dropdowns =====
function populateDepartmentDropdowns() {
    const deptSelect = elements.loginDeptSelect;
    const newStaffDept = elements.newStaffDept;
    const newDeptAdminDept = elements.newDeptAdminDept;
    
    // Clear existing options
    deptSelect.innerHTML = '<option value="">-- Select Department --</option>';
    newStaffDept.innerHTML = '<option value="">-- Select Department --</option>';
    newDeptAdminDept.innerHTML = '<option value="">-- Select Department --</option>';
    
    appState.departments.forEach(dept => {
        deptSelect.innerHTML += `<option value="${dept.id}">${dept.name}</option>`;
        newStaffDept.innerHTML += `<option value="${dept.id}">${dept.name}</option>`;
        newDeptAdminDept.innerHTML += `<option value="${dept.id}">${dept.name}</option>`;
    });
}

// ===== Render Departments =====
function renderDepartments() {
    const grid = document.getElementById('departmentsGrid');
    if (!grid) return;
    
    grid.innerHTML = appState.departments.map(dept => {
        const deptEmojis = ['🏢', '💼', '🏭', '🔬', '📊', '🎯', '🚀', '💻', '📞', '🎨'];
        const emoji = deptEmojis[dept.id % deptEmojis.length];
        
        return `
            <div class="department-card card-lift">
                <div class="dept-header">
                    <div class="dept-icon">${emoji}</div>
                    <span class="dept-code">${dept.code}</span>
                </div>
                <h3 class="dept-name">${dept.name}</h3>
                <p class="dept-head"><i class="fas fa-user-tie"></i> ${dept.head}</p>
                <div class="dept-stats">
                    <div class="dept-stat">
                        <span class="dept-stat-value">${dept.staffCount}</span>
                        <span class="dept-stat-label">Staff</span>
                    </div>
                    <div class="dept-stat">
                        <span class="dept-stat-value">${dept.wins}</span>
                        <span class="dept-stat-label">Wins</span>
                    </div>
                </div>
                <div class="dept-actions">
                    <button class="dept-edit-btn" onclick="editDepartment(${dept.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="dept-delete-btn" onclick="deleteDepartment(${dept.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// ===== Add Department =====
function addDepartment() {
    const nameInput = document.getElementById('newDeptName');
    const codeInput = document.getElementById('newDeptCode');
    const headInput = document.getElementById('newDeptHead');
    
    const name = nameInput.value.trim();
    const code = codeInput.value.trim().toUpperCase();
    const head = headInput.value.trim();
    
    if (!name || !code) {
        showToast('Please enter department name and code', 'error');
        return;
    }
    
    // Check for duplicate
    const exists = appState.departments.find(d => d.code === code || d.name.toLowerCase() === name.toLowerCase());
    if (exists) {
        showToast('Department already exists!', 'error');
        return;
    }
    
    const newDept = {
        id: Date.now(),
        name,
        code,
        head: head || 'TBD',
        staffCount: 0,
        wins: 0
    };
    
    appState.departments.push(newDept);
    
    // Clear form
    nameInput.value = '';
    codeInput.value = '';
    headInput.value = '';
    
    // Re-render
    renderDepartments();
    updateDepartmentStats();
    updateStaffDropdown();
    
    showToast(`Department "${name}" added successfully!`, 'success');
}

// ===== Edit Department =====
editDepartment = function(id) {
    const dept = appState.departments.find(d => d.id === id);
    if (!dept) return;
    
    const newName = prompt('Enter new department name:', dept.name);
    if (newName && newName.trim()) {
        dept.name = newName.trim();
        renderDepartments();
        showToast('Department updated!', 'success');
    }
};

// ===== Delete Department =====
deleteDepartment = function(id) {
    const dept = appState.departments.find(d => d.id === id);
    if (!dept) return;
    
    if (confirm(`Are you sure you want to delete "${dept.name}" department?`)) {
        appState.departments = appState.departments.filter(d => d.id !== id);
        renderDepartments();
        updateDepartmentStats();
        updateStaffDropdown();
        showToast('Department deleted!', 'success');
    }
};

// ===== Update Department Stats =====
function updateDepartmentStats() {
    const totalDepts = appState.departments.length;
    const totalStaff = appState.departments.reduce((sum, d) => sum + d.staffCount, 0);
    const totalWins = appState.departments.reduce((sum, d) => sum + d.wins, 0);
    
    document.getElementById('totalDepts').textContent = totalDepts;
    document.getElementById('totalStaff').textContent = totalStaff;
    document.getElementById('deptWins').textContent = totalWins;
}

// ===== Update Staff Dropdown =====
function updateStaffDropdown() {
    const select = document.getElementById('staffSelect');
    if (!select) return;
    
    // Keep the first option
    const firstOption = select.options[0];
    select.innerHTML = '';
    select.add(firstOption);
    
    // Filter staff based on role
    let filteredStaff = appState.staff;
    if (appState.userRole === 'deptadmin') {
        filteredStaff = appState.staff.filter(s => s.departmentId === appState.currentUser.departmentId);
    }
    
    filteredStaff.forEach(staff => {
        const option = document.createElement('option');
        option.value = staff.id;
        option.textContent = `${staff.name} - ${staff.department}`;
        select.appendChild(option);
    });
}

// ===== Render Staff Table =====
function renderStaffTable() {
    const tbody = elements.staffTableBody;
    if (!tbody) return;
    
    // Filter based on role
    let filteredStaff = appState.staff;
    if (appState.userRole === 'deptadmin') {
        filteredStaff = appState.staff.filter(s => s.departmentId === appState.currentUser.departmentId);
    }
    
    tbody.innerHTML = filteredStaff.map(staff => {
        const dept = appState.departments.find(d => d.id === staff.departmentId);
        return `
            <tr>
                <td>${staff.id}</td>
                <td>
                    <div class="staff-cell">
                        <div class="staff-avatar">${staff.avatar}</div>
                        <span>${staff.name}</span>
                    </div>
                </td>
                <td>${dept ? dept.name : staff.department}</td>
                <td>${staff.email}</td>
                <td class="status-${staff.status}">${staff.status}</td>
                <td>
                    <button class="action-btn" onclick="editStaff(${staff.id})">Edit</button>
                    <button class="action-btn delete-btn" onclick="deleteStaff(${staff.id})">Delete</button>
                </td>
            </tr>
        `;
    }).join('');
}

// ===== Add Staff =====
function addStaff() {
    const name = document.getElementById('newStaffName').value.trim();
    const deptId = parseInt(document.getElementById('newStaffDept').value);
    const email = document.getElementById('newStaffEmail').value.trim();
    
    if (!name || !deptId || !email) {
        showToast('Please fill all fields', 'error');
        return;
    }
    
    const dept = appState.departments.find(d => d.id === deptId);
    
    const newStaff = {
        id: Date.now(),
        name,
        department: dept.name,
        departmentId: deptId,
        avatar: '👤',
        email,
        wins: 0,
        nominations: 0,
        points: 0,
        status: 'active'
    };
    
    appState.staff.push(newStaff);
    
    // Update department staff count
    dept.staffCount++;
    
    // Clear form
    document.getElementById('newStaffName').value = '';
    document.getElementById('newStaffDept').value = '';
    document.getElementById('newStaffEmail').value = '';
    
    // Re-render
    renderStaffTable();
    updateDepartmentStats();
    updateStaffDropdown();
    
    showToast(`Staff member "${name}" added successfully!`, 'success');
}

// ===== Edit Staff =====
editStaff = function(id) {
    const staff = appState.staff.find(s => s.id === id);
    if (!staff) return;
    
    const newName = prompt('Enter new name:', staff.name);
    if (newName && newName.trim()) {
        staff.name = newName.trim();
        renderStaffTable();
        showToast('Staff updated!', 'success');
    }
};

// ===== Delete Staff =====
deleteStaff = function(id) {
    const staff = appState.staff.find(s => s.id === id);
    if (!staff) return;
    
    if (confirm(`Are you sure you want to delete "${staff.name}"?`)) {
        appState.staff = appState.staff.filter(s => s.id !== id);
        
        // Update department staff count
        const dept = appState.departments.find(d => d.id === staff.departmentId);
        if (dept) dept.staffCount--;
        
        renderStaffTable();
        updateDepartmentStats();
        updateStaffDropdown();
        showToast('Staff deleted!', 'success');
    }
};

// ===== Render Department Admins Table =====
function renderDeptAdminsTable() {
    const tbody = elements.deptAdminsTableBody;
    if (!tbody) return;
    
    const deptAdmins = appState.users.filter(u => u.role === 'deptadmin');
    
    tbody.innerHTML = deptAdmins.map(admin => {
        const dept = appState.departments.find(d => d.id === admin.departmentId);
        return `
            <tr>
                <td>${admin.username}</td>
                <td>${dept ? dept.name : 'N/A'}</td>
                <td>${new Date().toLocaleDateString()}</td>
                <td>
                    <button class="action-btn delete-btn" onclick="deleteDeptAdmin(${admin.id})">Delete</button>
                </td>
            </tr>
        `;
    }).join('');
}

// ===== Create Department Admin =====
function createDeptAdmin() {
    const username = document.getElementById('newDeptAdminUsername').value.trim();
    const deptId = parseInt(document.getElementById('newDeptAdminDept').value);
    const password = document.getElementById('newDeptAdminPassword').value.trim();
    
    if (!username || !deptId || !password) {
        showToast('Please fill all fields', 'error');
        return;
    }
    
    // Check if username exists
    if (appState.users.find(u => u.username === username)) {
        showToast('Username already exists!', 'error');
        return;
    }
    
    const dept = appState.departments.find(d => d.id === deptId);
    
    const newAdmin = {
        id: Date.now(),
        username,
        password,
        role: 'deptadmin',
        departmentId: deptId,
        name: `${dept.name} Admin`
    };
    
    appState.users.push(newAdmin);
    
    // Clear form
    document.getElementById('newDeptAdminUsername').value = '';
    document.getElementById('newDeptAdminDept').value = '';
    document.getElementById('newDeptAdminPassword').value = '';
    
    // Re-render
    renderDeptAdminsTable();
    
    showToast(`Department admin "${username}" created!`, 'success');
}

// ===== Delete Department Admin =====
deleteDeptAdmin = function(id) {
    const admin = appState.users.find(u => u.id === id);
    if (!admin) return;
    
    if (confirm(`Are you sure you want to delete admin "${admin.username}"?`)) {
        appState.users = appState.users.filter(u => u.id !== id);
        renderDeptAdminsTable();
        showToast('Admin deleted!', 'success');
    }
};

// ===== Countdown Timer =====
function startCountdown() {
    function updateTimer() {
        const now = new Date().getTime();
        const distance = appState.deadline - now;
        
        if (distance < 0) {
            document.getElementById('countdownTimer').textContent = 'ENDED';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('countdownTimer').textContent = 
            `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }
    
    updateTimer();
    setInterval(updateTimer, 1000);
}

// ===== Update Points Display =====
function updatePointsDisplay() {
    document.getElementById('pointsDisplay').textContent = appState.userPoints;
}

// ===== Render Leaderboard =====
function renderLeaderboard() {
    const sorted = [...appState.staff].sort((a, b) => b.points - a.points);
    
    // Update podium
    if (sorted[0]) {
        document.getElementById('podium1Name').textContent = sorted[0].name;
        document.getElementById('podium1Points').textContent = `${sorted[0].points} pts`;
    }
    if (sorted[1]) {
        document.getElementById('podium2Name').textContent = sorted[1].name;
        document.getElementById('podium2Points').textContent = `${sorted[1].points} pts`;
    }
    if (sorted[2]) {
        document.getElementById('podium3Name').textContent = sorted[2].name;
        document.getElementById('podium3Points').textContent = `${sorted[2].points} pts`;
    }
    
    // Update table
    const tbody = document.getElementById('leaderboardBody');
    tbody.innerHTML = sorted.map((staff, index) => {
        const rankClass = index === 0 ? 'gold' : index === 1 ? 'silver' : index === 2 ? 'bronze' : '';
        const badges = getBadges(staff);
        
        return `
            <tr class="stagger-item" style="animation-delay: ${index * 0.1}s">
                <td class="rank ${rankClass}">#${index + 1}</td>
                <td>
                    <div class="staff-cell">
                        <div class="staff-avatar">${staff.avatar}</div>
                        <span>${staff.name}</span>
                    </div>
                </td>
                <td>${staff.department}</td>
                <td>${staff.wins}</td>
                <td>${staff.nominations}</td>
                <td><strong>${staff.points}</strong></td>
                <td>
                    <div class="badges-cell">
                        ${badges}
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

// ===== Get Badges =====
function getBadges(staff) {
    let badges = '';
    if (staff.wins >= 1) badges += '<span class="mini-badge" title="First Win">⭐</span>';
    if (staff.wins >= 3) badges += '<span class="mini-badge" title="3 Wins">🏆</span>';
    if (staff.wins >= 5) badges += '<span class="mini-badge" title="5 Wins">👑</span>';
    if (staff.nominations >= 10) badges += '<span class="mini-badge" title="Team Player">🤝</span>';
    return badges || '-';
}

// ===== Floating Particles =====
function initParticles() {
    const container = document.createElement('div');
    container.className = 'particles-bg';
    
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particle.style.animationDuration = `${15 + Math.random() * 10}s`;
        
        const colors = ['#6366f1', '#8b5cf6', '#f59e0b', '#10b981', '#ec4899'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        container.appendChild(particle);
    }
    
    document.body.appendChild(container);
}

// ===== Keyboard Shortcuts =====
function showKeyboardHints() {
    const hints = document.createElement('div');
    hints.className = 'keyboard-hints';
    hints.innerHTML = `
        <span class="kbd">1</span> Nominate
        <span class="kbd">2</span> Candidates
        <span class="kbd">3</span> Vote
        <span class="kbd">4</span> Winner
        <span class="kbd">5</span> History
        <span class="kbd">6</span> Departments
    `;
    document.body.appendChild(hints);
}

function setupKeyboardShortcuts(e) {
    const shortcuts = {
        '1': 'nominate',
        '2': 'candidates',
        '3': 'vote',
        '4': 'winner',
        '5': 'history',
        '6': 'departments'
    };
    
    if (shortcuts[e.key] && !e.target.matches('input, textarea, select')) {
        e.preventDefault();
        switchTab(shortcuts[e.key]);
    }
    
    if (e.ctrlKey && e.key === 'n') {
        e.preventDefault();
        switchTab('nominate');
        elements.staffSelect.focus();
    }
    
    if (e.key === 'Escape') {
        const modal = document.querySelector('.modal-overlay.active');
        if (modal) {
            modal.classList.remove('active');
        }
    }
}

// ===== Set Current Month =====
function setCurrentMonth() {
    const now = new Date();
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                        'July', 'August', 'September', 'October', 'November', 'December'];
    const currentMonth = `${monthNames[now.getMonth()]} ${now.getFullYear()}`;
    document.getElementById('currentMonth').textContent = currentMonth;
    document.getElementById('certMonth').textContent = currentMonth;
}

// ===== Event Listeners =====
function setupEventListeners() {
    // Tab navigation
    elements.tabButtons.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Hash change listener for URL navigation
    window.addEventListener('hashchange', handleHashChange);

    // Keyboard shortcuts
    document.addEventListener('keydown', setupKeyboardShortcuts);

    // Self-nomination toggle
    const selfNominateCheckbox = document.getElementById('selfNominate');
    if (selfNominateCheckbox) {
        selfNominateCheckbox.addEventListener('change', handleSelfNominate);
    }

    // Leaderboard filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterLeaderboard(btn.dataset.period);
        });
    });

    // Add department button
    const addDeptBtn = document.getElementById('addDeptBtn');
    if (addDeptBtn) {
        addDeptBtn.addEventListener('click', addDepartment);
    }

    // Add staff button
    const addStaffBtn = document.getElementById('addStaffBtn');
    if (addStaffBtn) {
        addStaffBtn.addEventListener('click', addStaff);
    }

    // Create dept admin button
    const createDeptAdminBtn = document.getElementById('createDeptAdminBtn');
    if (createDeptAdminBtn) {
        createDeptAdminBtn.addEventListener('click', createDeptAdmin);
    }

    // Quick reason chips
    document.querySelectorAll('.reason-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const reason = chip.dataset.reason;
            const textarea = document.getElementById('nominationReason');
            textarea.value = reason;
            updateAIAnalysis();
        });
    });

    // AI Enhance button
    elements.aiEnhanceBtn.addEventListener('click', enhanceNomination);

    // Use suggestion button
    elements.useSuggestionBtn.addEventListener('click', useSuggestion);

    // Submit nomination
    elements.submitNomination.addEventListener('click', submitNomination);

    // Real-time AI analysis
    elements.nominationReason.addEventListener('input', debounce(updateAIAnalysis, 500));

    // Year filter
    elements.yearFilter.addEventListener('change', renderHistory);
}

// ===== Handle Self-Nominate =====
function handleSelfNominate(e) {
    const staffSelect = elements.staffSelect;
    if (e.target.checked) {
        // Auto-select current user
        const currentUser = appState.currentUser;
        staffSelect.value = currentUser.id;
        staffSelect.disabled = true;
        showToast('Self-nomination enabled!', 'info');
    } else {
        staffSelect.value = '';
        staffSelect.disabled = false;
    }
}

// ===== Filter Leaderboard =====
function filterLeaderboard(period) {
    let filtered = [...appState.staff];
    
    if (period === '2026') {
        filtered = filtered.filter(s => s.points > 0);
    } else if (period === '2025') {
        filtered = filtered.filter(s => s.points < 400);
    } else if (period === 'quarter') {
        filtered = filtered.slice(0, 5);
    }
    
    // Re-render with filtered data (simplified)
    renderLeaderboard();
}

// ===== Tab Switching =====
function switchTab(tabId) {
    elements.tabContents.forEach(content => content.classList.remove('active'));
    elements.tabButtons.forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active');
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
    
    appState.currentTab = tabId;
    
    // Update URL hash
    window.location.hash = tabId;
    
    if (tabId === 'winner' && appState.winner) {
        showWinner();
    }
}

// ===== Handle Hash Changes =====
function handleHashChange() {
    const hash = window.location.hash.replace('#', '') || 'nominate';
    const validTabs = ['nominate', 'candidates', 'vote', 'winner', 'history', 'leaderboard', 'departments'];
    
    if (validTabs.includes(hash)) {
        switchTab(hash);
    } else {
        switchTab('nominate');
    }
}

// ===== AI Enhancement =====
function enhanceNomination() {
    const text = elements.nominationReason.value;
    const category = document.querySelector('input[name="category"]:checked').value;
    
    if (!text.trim()) {
        showToast('Please enter a nomination reason first', 'error');
        return;
    }
    
    elements.aiEnhanceBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> AI Analyzing...';
    
    setTimeout(() => {
        const enhanced = AI.enhanceNomination(text, category);
        elements.aiSuggestionText.textContent = enhanced;
        elements.aiSuggestion.style.display = 'block';
        elements.aiEnhanceBtn.innerHTML = '<i class="fas fa-magic"></i> AI Enhance My Nomination';
        showToast('AI enhancement complete!', 'success');
    }, 1000);
}

// ===== Use Suggestion =====
function useSuggestion() {
    elements.nominationReason.value = elements.aiSuggestionText.textContent;
    elements.aiSuggestion.style.display = 'none';
    updateAIAnalysis();
    showToast('Suggestion applied!', 'success');
}

// ===== Update AI Analysis =====
function updateAIAnalysis() {
    const text = elements.nominationReason.value || 'Waiting for input...';
    const category = document.querySelector('input[name="category"]:checked')?.value || 'dedication';
    
    // Impact Score
    const impact = AI.calculateImpact(text, category);
    elements.impactScore.style.width = `${impact}%`;
    elements.impactValue.textContent = `${Math.round(impact)}%`;
    
    // Sentiment
    const sentiment = AI.analyzeSentiment(text);
    elements.sentimentValue.textContent = text.length > 10 ? sentiment.sentiment : 'Waiting for input...';
    elements.sentimentValue.style.color = sentiment.color;
    
    // Keywords
    const keywords = AI.extractKeywords(text);
    elements.keywords.innerHTML = keywords.map(k => `<span class="keyword">${k}</span>`).join('');
}

// ===== Submit Nomination =====
function submitNomination() {
    const staffSelect = elements.staffSelect;
    const isSelfNominate = elements.selfNominate?.checked || false;
    
    let staffId;
    if (isSelfNominate) {
        staffId = appState.currentUser.id;
    } else {
        staffId = parseInt(staffSelect.value);
    }
    
    const category = document.querySelector('input[name="category"]:checked').value;
    const reason = elements.nominationReason.value;
    const evidence = document.getElementById('evidenceLink').value;
    
    if (!staffId || !reason.trim()) {
        showToast('Please select a staff member and enter a reason', 'error');
        return;
    }
    
    const staff = appState.staff.find(s => s.id === staffId);
    const aiScore = AI.calculateImpact(reason, category);
    
    const nomination = {
        id: Date.now(),
        staffId,
        name: staff.name,
        department: staff.department,
        category,
        reason,
        evidence,
        aiScore,
        votes: 0,
        nominatedAt: new Date()
    };
    
    appState.candidates.push(nomination);
    
    // Award points for nomination
    appState.userPoints += 10;
    updatePointsDisplay();
    
    // Clear form
    staffSelect.value = '';
    if (elements.selfNominate) {
        elements.selfNominate.checked = false;
        staffSelect.disabled = false;
    }
    elements.nominationReason.value = '';
    document.getElementById('evidenceLink').value = '';
    elements.aiSuggestion.style.display = 'none';
    
    // Reset AI analysis
    elements.impactScore.style.width = '0%';
    elements.impactValue.textContent = '--';
    elements.sentimentValue.textContent = 'Waiting for input...';
    elements.keywords.innerHTML = '<span class="keyword">--</span>';
    
    // Update UI
    renderCandidates();
    renderVotingCards();
    
    showToast(`${staff.name} has been nominated! +10 points`, 'success');
}

// ===== Render Candidates =====
function renderCandidates() {
    const sorted = [...appState.candidates].sort((a, b) => b.aiScore - a.aiScore);
    
    elements.candidatesGrid.innerHTML = sorted.map((candidate, index) => {
        const categoryLabels = {
            teamwork: 'Teamwork',
            innovation: 'Innovation',
            leadership: 'Leadership',
            dedication: 'Dedication',
            excellence: 'Excellence'
        };
        
        return `
            <div class="candidate-card">
                <div class="candidate-rank">${index + 1}</div>
                <div class="candidate-info">
                    <div class="candidate-avatar">${appState.staff.find(s => s.id === candidate.staffId)?.avatar || '👤'}</div>
                    <div class="candidate-details">
                        <h3>${candidate.name}</h3>
                        <p>${candidate.department}</p>
                    </div>
                </div>
                <div class="candidate-category">
                    <i class="fas fa-${getCategoryIcon(candidate.category)}"></i>
                    ${categoryLabels[candidate.category]}
                </div>
                <p class="candidate-reason">${candidate.reason}</p>
                <div class="candidate-stats">
                    <div class="candidate-stat">
                        <div class="candidate-stat-value">${candidate.votes}</div>
                        <div class="candidate-stat-label">Votes</div>
                    </div>
                    <div class="candidate-stat">
                        <div class="candidate-stat-value">${candidate.reason.split(' ').length}</div>
                        <div class="candidate-stat-label">Words</div>
                    </div>
                </div>
                <div class="ai-score-badge">
                    <i class="fas fa-robot"></i> ${Math.round(candidate.aiScore)}%
                </div>
            </div>
        `;
    }).join('');
    
    // Update AI insight
    elements.aiInsight.textContent = AI.generateInsight(appState.candidates);
}

// ===== Get Category Icon =====
function getCategoryIcon(category) {
    const icons = {
        teamwork: 'users',
        innovation: 'lightbulb',
        leadership: 'crown',
        dedication: 'heart',
        excellence: 'medal'
    };
    return icons[category] || 'star';
}

// ===== Render Voting Cards =====
function renderVotingCards() {
    if (appState.candidates.length === 0) {
        elements.votingGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 40px;">No candidates yet. Please nominate someone first!</p>';
        return;
    }
    
    elements.votingGrid.innerHTML = appState.candidates.map(candidate => `
        <div class="vote-card" data-id="${candidate.id}">
            <div class="avatar">${appState.staff.find(s => s.id === candidate.staffId)?.avatar || '👤'}</div>
            <h3>${candidate.name}</h3>
            <p>${candidate.department}</p>
            <button class="vote-btn" onclick="castVote(${candidate.id})">
                <i class="fas fa-heart"></i> Vote
            </button>
        </div>
    `).join('');
    
    // Update AI recommendation
    const recommended = AI.getRecommendation(appState.candidates);
    if (recommended) {
        const staff = appState.staff.find(s => s.id === recommended.staffId);
        elements.recommendation.querySelector('.recommendation-name').textContent = staff?.name || 'N/A';
    } else {
        elements.recommendation.querySelector('.recommendation-name').textContent = 'No candidates';
    }
}

// ===== Cast Vote =====
function castVote(candidateId) {
    if (appState.votesRemaining <= 0) {
        showToast('You have used all your votes!', 'error');
        return;
    }
    
    const candidate = appState.candidates.find(c => c.id === candidateId);
    if (!candidate) return;
    
    // Check if already voted for this candidate
    if (appState.votes.includes(candidateId)) {
        showToast('You have already voted for this candidate!', 'error');
        return;
    }
    
    candidate.votes++;
    appState.votes.push(candidateId);
    appState.votesRemaining--;
    
    // Award points for voting
    appState.userPoints += 5;
    updatePointsDisplay();
    
    elements.votesRemaining.textContent = appState.votesRemaining;
    
    // Update UI
    renderVotingCards();
    renderCandidates();
    
    // Update winner if this is the most voted
    determineWinner();
    
    showToast(`Vote cast for ${candidate.name}! +5 points`, 'success');
}

// ===== Determine Winner =====
function determineWinner() {
    if (appState.candidates.length === 0) return;
    
    const sorted = [...appState.candidates].sort((a, b) => b.votes - a.votes);
    const topCandidate = sorted[0];
    
    if (topCandidate.votes > 0) {
        appState.winner = topCandidate;
        showWinner();
    }
}

// ===== Show Winner =====
function showWinner() {
    if (!appState.winner) {
        elements.winnerName.textContent = 'TBD';
        elements.winnerDepartment.textContent = '--';
        elements.voteCount.textContent = '0';
        elements.nominationCount.textContent = '0';
        elements.aiScore.textContent = '0%';
        return;
    }
    
    const staff = appState.staff.find(s => s.id === appState.winner.staffId);
    
    elements.winnerName.textContent = staff?.name || appState.winner.name;
    elements.winnerDepartment.textContent = appState.winner.department;
    elements.voteCount.textContent = appState.winner.votes;
    elements.nominationCount.textContent = '1';
    elements.aiScore.textContent = `${Math.round(appState.winner.aiScore)}%`;
    
    // Update certificate
    elements.certName.textContent = staff?.name || appState.winner.name;
    
    // Generate celebration message
    elements.aiCelebrationMessage.textContent = AI.generateCelebrationMessage(
        staff?.name || appState.winner.name,
        appState.winner.category
    );
    
    // Trigger confetti
    if (appState.winner.votes > 0) {
        startConfetti();
    }
}

// ===== Render History =====
function renderHistory() {
    const year = elements.yearFilter.value;
    const filtered = appState.history.filter(h => h.month.includes(year));
    
    elements.historyGrid.innerHTML = filtered.map(h => `
        <div class="history-card">
            <div class="history-month">
                <i class="fas fa-calendar"></i>
                ${h.month}
            </div>
            <div class="winner-info">
                <div class="avatar">${appState.staff.find(s => s.id === h.staffId)?.avatar || '👤'}</div>
                <div>
                    <h3>${h.name}</h3>
                    <p>${h.department}</p>
                </div>
            </div>
            <div class="history-votes">
                <i class="fas fa-heart"></i>
                ${h.votes} votes
            </div>
        </div>
    `).join('');
    
    if (filtered.length === 0) {
        elements.historyGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 40px;">No winners for this year yet.</p>';
    }
}

// ===== Update Analytics =====
function updateAnalytics() {
    // Most wins
    const winCounts = {};
    appState.history.forEach(h => {
        winCounts[h.name] = (winCounts[h.name] || 0) + 1;
    });
    const topWinner = Object.entries(winCounts).sort((a, b) => b[1] - a[1])[0];
    elements.mostWins.textContent = topWinner ? `${topWinner[0]} (${topWinner[1]})` : 'N/A';
    
    // Top department
    const deptCounts = {};
    appState.history.forEach(h => {
        deptCounts[h.department] = (deptCounts[h.department] || 0) + 1;
    });
    const topDept = Object.entries(deptCounts).sort((a, b) => b[1] - a[1])[0];
    elements.topDepartment.textContent = topDept ? topDept[0] : 'N/A';
    
    // Average tenure (simulated)
    elements.avgTenure.textContent = '2.4 years';
}

// ===== Download Certificate =====
function downloadCertificate() {
    showToast('Certificate downloaded!', 'success');
}

// ===== Confetti Animation =====
let confettiActive = false;
function startConfetti() {
    if (confettiActive) return;
    confettiActive = true;
    
    const canvas = elements.confettiCanvas;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confetti = [];
    const colors = ['#6366f1', '#8b5cf6', '#f59e0b', '#10b981', '#ec4899'];
    
    for (let i = 0; i < 150; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 10 + 5,
            speed: Math.random() * 3 + 2,
            angle: Math.random() * Math.PI * 2,
            spin: Math.random() * 0.2 - 0.1
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confetti.forEach(c => {
            c.y += c.speed;
            c.angle += c.spin;
            
            if (c.y > canvas.height) {
                c.y = -20;
                c.x = Math.random() * canvas.width;
            }
            
            ctx.save();
            ctx.translate(c.x, c.y);
            ctx.rotate(c.angle);
            ctx.fillStyle = c.color;
            ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size);
            ctx.restore();
        });
        
        if (confettiActive) {
            requestAnimationFrame(animate);
        }
    }
    
    animate();
    
    // Stop after 5 seconds
    setTimeout(() => {
        confettiActive = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 5000);
}

// ===== Toast Notifications =====
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: 'check-circle',
        error: 'times-circle',
        info: 'info-circle'
    };
    
    toast.innerHTML = `
        <i class="fas fa-${icons[type]}"></i>
        <p>${message}</p>
    `;
    
    elements.toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== Utility: Debounce =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== Initialize on DOM Load =====
document.addEventListener('DOMContentLoaded', init);

// Make functions globally available
window.castVote = castVote;
window.downloadCertificate = downloadCertificate;
window.handleHashChange = handleHashChange;
window.filterLeaderboard = filterLeaderboard;
window.renderLeaderboard = renderLeaderboard;
window.editDepartment = editDepartment;
window.deleteDepartment = deleteDepartment;
window.editStaff = editStaff;
window.deleteStaff = deleteStaff;
window.deleteDeptAdmin = deleteDeptAdmin;
