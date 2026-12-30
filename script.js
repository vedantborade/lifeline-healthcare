/**
 * ==============================================================================
 * LIFELINE – Emergency & Healthcare Management System
 * Client-Side Application Engine (JavaScript ES6+)
 * 
 * Manages:
 * 1. Offline-First LocalStorage state (Donors, User Profile, Hospitals)
 * 2. Multi-section Single Page Application (SPA) navigation
 * 3. Dynamic Search & Filtering for Donors, Hospitals, and Ambulance Fleets
 * 4. Modal Dialogs & Safety Confirmations for Data Management
 * 5. Mobile-Responsive Menu and Toast Feedback Alerts
 * ==============================================================================
 */

// Storage Keys
const STORAGE_KEYS = {
  DONORS: 'lifeline_donors_v1',
  PROFILE: 'lifeline_profile_v1',
  USER_DONOR_ID: 'lifeline_user_donor_id_v1'
};

// Default Sample Seed Data
const DEFAULT_DONORS = [
  {
    id: 'donor-1',
    name: 'Aarav Patel',
    bloodGroup: 'O+',
    city: 'Mumbai',
    phone: '9820112345',
    age: 26,
    isDemo: true,
    status: 'Available',
    registeredDate: '2026-09-15'
  },
  {
    id: 'donor-2',
    name: 'Priya Sharma',
    bloodGroup: 'A+',
    city: 'New Delhi',
    phone: '9811223344',
    age: 24,
    isDemo: true,
    status: 'Available',
    registeredDate: '2026-10-01'
  },
  {
    id: 'donor-3',
    name: 'Rohan Deshmukh',
    bloodGroup: 'B+',
    city: 'Pune',
    phone: '9890334455',
    age: 29,
    isDemo: true,
    status: 'Available',
    registeredDate: '2026-08-20'
  },
  {
    id: 'donor-4',
    name: 'Ananya Iyer',
    bloodGroup: 'O-',
    city: 'Bengaluru',
    phone: '9845112233',
    age: 27,
    isDemo: true,
    status: 'Available',
    registeredDate: '2026-10-10'
  },
  {
    id: 'donor-5',
    name: 'Vikram Singh',
    bloodGroup: 'AB+',
    city: 'New Delhi',
    phone: '9871556677',
    age: 32,
    isDemo: true,
    status: 'Available',
    registeredDate: '2026-07-12'
  },
  {
    id: 'donor-6',
    name: 'Sneha Kulkarni',
    bloodGroup: 'A-',
    city: 'Pune',
    phone: '9822445566',
    age: 23,
    isDemo: true,
    status: 'Available',
    registeredDate: '2026-09-28'
  },
  {
    id: 'donor-7',
    name: 'Karthik Raja',
    bloodGroup: 'B-',
    city: 'Chennai',
    phone: '9840223344',
    age: 30,
    isDemo: true,
    status: 'Available',
    registeredDate: '2026-08-05'
  },
  {
    id: 'donor-8',
    name: 'Meera Nair',
    bloodGroup: 'AB-',
    city: 'Bengaluru',
    phone: '9845998877',
    age: 28,
    isDemo: true,
    status: 'Available',
    registeredDate: '2026-10-14'
  },
  {
    id: 'donor-9',
    name: 'Amitabh Roy',
    bloodGroup: 'O+',
    city: 'Kolkata',
    phone: '9830112233',
    age: 35,
    isDemo: true,
    status: 'Available',
    registeredDate: '2026-06-18'
  },
  {
    id: 'donor-10',
    name: 'Divya Reddy',
    bloodGroup: 'B+',
    city: 'Hyderabad',
    phone: '9849224466',
    age: 25,
    isDemo: true,
    status: 'Available',
    registeredDate: '2026-09-02'
  }
];

const HOSPITALS = [
  {
    id: 'hosp-1',
    name: 'AIIMS – All India Institute of Medical Sciences',
    city: 'New Delhi',
    area: 'Ansari Nagar, New Delhi',
    phone: '011-26588500',
    emergencyPhone: '011-26593677',
    specialties: ['Level 1 Trauma', 'Cardiac ICU', 'Stroke Unit', 'Pediatrics'],
    type: 'Government Apex Hospital'
  },
  {
    id: 'hosp-2',
    name: 'Safdarjung Hospital & Vardhman Mahavir Medical College',
    city: 'New Delhi',
    area: 'Ring Road, Opposite AIIMS',
    phone: '011-26165060',
    emergencyPhone: '011-26165032',
    specialties: ['24/7 Burns ICU', 'Emergency Casualty', 'General Surgery'],
    type: 'Government General'
  },
  {
    id: 'hosp-3',
    name: 'Fortis Memorial Research Institute (FMRI)',
    city: 'New Delhi',
    area: 'Sector 44, Gurugram / NCR',
    phone: '0124-7160000',
    emergencyPhone: '0124-7160999',
    specialties: ['Multi-Organ Transplant', 'Cardiac Cath Lab', 'Neuro Critical Care'],
    type: 'Accredited Multispecialty'
  },
  {
    id: 'hosp-4',
    name: 'King Edward Memorial (KEM) Hospital',
    city: 'Mumbai',
    area: 'Parel, Mumbai',
    phone: '022-24107000',
    emergencyPhone: '022-24136051',
    specialties: ['Emergency Trauma Center', 'Casualty 24x7', 'Cardiovascular Surgery'],
    type: 'Municipal Corporation Hospital'
  },
  {
    id: 'hosp-5',
    name: 'Lilavati Hospital & Research Centre',
    city: 'Mumbai',
    area: 'Bandra West, Mumbai',
    phone: '022-26751000',
    emergencyPhone: '022-26568000',
    specialties: ['24/7 Emergency Casualty', 'Intensive Care Unit (ICU)', 'Interventional Cardiology'],
    type: 'Private Multispecialty'
  },
  {
    id: 'hosp-6',
    name: 'Manipal Hospital – Old Airport Road',
    city: 'Bengaluru',
    area: 'HAL Airport Road, Bengaluru',
    phone: '080-25024444',
    emergencyPhone: '080-25023344',
    specialties: ['Emergency Medicine', 'Acute Stroke Protocol', 'Pediatric ICU'],
    type: 'Tertiary Care Hospital'
  },
  {
    id: 'hosp-7',
    name: 'Victoria Hospital (Bangalore Medical College)',
    city: 'Bengaluru',
    area: 'K.R. Market, Bengaluru',
    phone: '080-26701150',
    emergencyPhone: '080-26703294',
    specialties: ['24/7 Casualty', 'Trauma and Orthopaedics', 'Blood Bank'],
    type: 'Government Medical College'
  },
  {
    id: 'hosp-8',
    name: 'Ruby Hall Clinic',
    city: 'Pune',
    area: 'Sassoon Road, Pune',
    phone: '020-66455100',
    emergencyPhone: '020-66455133',
    specialties: ['Trauma & Critical Care', 'Advanced Cardiac Care', 'Organ Transplant'],
    type: 'NABH Accredited Hospital'
  },
  {
    id: 'hosp-9',
    name: 'Sassoon General Hospital',
    city: 'Pune',
    area: 'Near Pune Railway Station',
    phone: '020-26128000',
    emergencyPhone: '020-26127000',
    specialties: ['24/7 Casualty Ward', 'Burns Unit', 'Regional Blood Bank'],
    type: 'Government Teaching Hospital'
  },
  {
    id: 'hosp-10',
    name: 'Apollo Health City',
    city: 'Hyderabad',
    area: 'Jubilee Hills, Hyderabad',
    phone: '040-23607777',
    emergencyPhone: '1066',
    specialties: ['24/7 Emergency Casualty', 'Stroke & Trauma Care', 'Heart Institute'],
    type: 'Private Tertiary Hospital'
  },
  {
    id: 'hosp-11',
    name: 'Apollo Hospital – Greams Road',
    city: 'Chennai',
    area: 'Greams Lane, Chennai',
    phone: '044-28290200',
    emergencyPhone: '1066',
    specialties: ['Emergency & Trauma', 'Cardiothoracic Surgery', 'Neuro ICU'],
    type: 'Super Speciality Hospital'
  },
  {
    id: 'hosp-12',
    name: 'SSKM Government Medical College & Hospital',
    city: 'Kolkata',
    area: 'Bhowanipore, Kolkata',
    phone: '033-22231589',
    emergencyPhone: '033-22041100',
    specialties: ['Apex Referral Hospital', 'Emergency Casualty', 'Trauma Care'],
    type: 'Government Apex Hospital'
  }
];

const AMBULANCE_FLEETS = [
  {
    name: 'Central 108 Emergency Medical Response',
    city: 'New Delhi',
    type: 'Government Free EMS',
    phone: '108',
    capabilities: ['Trained Emergency Medical Technicians (EMT)', 'Oxygen & Suction Units', 'First Aid Trauma Kit']
  },
  {
    name: 'Red Cross Society Ambulance Depot',
    city: 'New Delhi',
    type: 'Non-Profit Organization',
    phone: '011-23716441',
    capabilities: ['Patient Transport', 'Basic Life Support (BLS)', 'Stretcher Patient Facility']
  },
  {
    name: 'Mumbai 108 Maharashtra EMS Fleet',
    city: 'Mumbai',
    type: 'State Government EMS',
    phone: '108',
    capabilities: ['GPS-Tracked Dispatch', 'Advanced Cardiac Life Support (ACLS)', 'Free Toll-Free Dispatch']
  },
  {
    name: 'Cardiac Mobile ICU on Wheels',
    city: 'Mumbai',
    type: 'Private Intensive Fleet',
    phone: '022-26568000',
    capabilities: ['Ventilator Support', 'Defibrillator & Multi-Para Monitors', 'Doctor on Board']
  },
  {
    name: 'Arogya Kavacha 108 Fleet',
    city: 'Bengaluru',
    type: 'Karnataka State EMS',
    phone: '108',
    capabilities: ['Rapid City Transit', 'Trained Paramedic Team', 'Neonatal Transport Unit']
  },
  {
    name: 'St. John Ambulance Association',
    city: 'Bengaluru',
    type: 'Certified Emergency Fleet',
    phone: '080-25588383',
    capabilities: ['Inter-Hospital Transfer', 'Oxygen-Equipped Ambulances', '24x7 Control Room']
  },
  {
    name: 'Pune Dial 108 Central Response',
    city: 'Pune',
    type: 'Government Free EMS',
    phone: '108',
    capabilities: ['Accident Trauma Dispatch', 'Oxygen & Resuscitation', 'Free Emergency Transfer']
  },
  {
    name: 'Life Rescue Private ICU Ambulance',
    city: 'Pune',
    type: 'Critical Care Provider',
    phone: '020-66455133',
    capabilities: ['Advanced ICU Setup', 'Portable Ventilator', 'Specialized Medical Escort']
  }
];

const EMERGENCY_CONTACTS = [
  {
    number: '112',
    name: 'National Emergency Support System (ERSS)',
    desc: 'Unified emergency response integrating Police, Fire, and Medical assistance pan-India.',
    category: 'Universal'
  },
  {
    number: '108',
    name: 'Emergency Medical Service & Ambulance',
    desc: 'Free 24x7 ambulance dispatch with trained paramedic emergency responders.',
    category: 'Medical'
  },
  {
    number: '102',
    name: 'Free Mother & Child Health Transport',
    desc: 'Government emergency referral transit for pregnant women and newborns.',
    category: 'Maternal'
  },
  {
    number: '104',
    name: 'National Health Helpline & Medical Advice',
    desc: '24/7 medical advice, blood availability directory, and health scheme information.',
    category: 'Advisory'
  },
  {
    number: '1078',
    name: 'National Disaster Management Authority (NDRF)',
    desc: 'Immediate emergency disaster relief response for floods, cyclones, and earthquakes.',
    category: 'Disaster'
  },
  {
    number: '1091',
    name: 'Women in Distress Emergency Helpline',
    desc: '24x7 rapid emergency response for women safety and harassment protection.',
    category: 'Safety'
  },
  {
    number: '14567',
    name: 'Senior Citizen Elder Line',
    desc: 'National helpline for elderly medical rescue, abuse intervention, and support.',
    category: 'Elderly'
  },
  {
    number: '14416',
    name: 'Tele-MANAS Mental Health Support',
    desc: 'Government 24/7 free mental health and psychological distress intervention hotline.',
    category: 'Mental Health'
  },
  {
    number: '1098',
    name: 'Childline Emergency Rescue',
    desc: 'Nationwide emergency helpline for abandoned, distressed, or lost children.',
    category: 'Children'
  },
  {
    number: '1930',
    name: 'National Cyber Financial Crime Helpline',
    desc: 'Emergency reporting of digital financial fraud, UPI scams, and unauthorized debits.',
    category: 'Cyber Safety'
  }
];

// App State
let donorsList = [];
let pendingDeleteId = null;

// DOM Elements
const navMenu = document.getElementById('nav-menu');
const mobileToggle = document.getElementById('mobile-toggle');
const donorsContainer = document.getElementById('donors-container');
const hospitalsContainer = document.getElementById('hospitals-container');
const ambulanceContainer = document.getElementById('ambulance-container');
const contactsContainer = document.getElementById('contacts-container');

// Filters
const filterBloodGroup = document.getElementById('filter-blood-group');
const filterDonorCity = document.getElementById('filter-donor-city');
const resetDonorFilterBtn = document.getElementById('reset-donor-filter-btn');

const searchHospitalQuery = document.getElementById('search-hospital-query');
const filterHospitalCity = document.getElementById('filter-hospital-city');
const resetHospitalFilterBtn = document.getElementById('reset-hospital-filter-btn');
const ambulanceCitySelect = document.getElementById('ambulance-city-select');

// Modals
const donorModal = document.getElementById('donor-modal');
const deleteModal = document.getElementById('delete-modal');
const openRegisterDonorBtn = document.getElementById('open-register-donor-btn');
const closeDonorModalBtn = document.getElementById('close-donor-modal-btn');
const cancelDonorModalBtn = document.getElementById('cancel-donor-modal-btn');
const donorRegisterForm = document.getElementById('donor-register-form');

const closeDeleteModalBtn = document.getElementById('close-delete-modal-btn');
const cancelDeleteBtn = document.getElementById('cancel-delete-btn');
const confirmDeleteBtn = document.getElementById('confirm-delete-btn');

// Dashboard & Profile
const profileForm = document.getElementById('profile-form');
const userDonorStatusBox = document.getElementById('user-donor-status-box');
const btnSeedData = document.getElementById('btn-seed-data');
const btnClearAll = document.getElementById('btn-clear-all');

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  initLocalStorage();
  setupNavigation();
  setupDonorsModule();
  setupHospitalsModule();
  setupAmbulanceModule();
  setupContactsModule();
  setupDashboardModule();
  setupAccordions();
  setupModals();
  updateHeroCounters();
});

/**
 * Initializes and seeds LocalStorage if first visit
 */
function initLocalStorage() {
  const storedDonors = localStorage.getItem(STORAGE_KEYS.DONORS);
  if (!storedDonors) {
    localStorage.setItem(STORAGE_KEYS.DONORS, JSON.stringify(DEFAULT_DONORS));
    donorsList = [...DEFAULT_DONORS];
  } else {
    try {
      donorsList = JSON.parse(storedDonors);
    } catch (e) {
      donorsList = [...DEFAULT_DONORS];
      localStorage.setItem(STORAGE_KEYS.DONORS, JSON.stringify(DEFAULT_DONORS));
    }
  }
}

/**
 * Updates quick stats counters on the home hero banner
 */
function updateHeroCounters() {
  const counterDonors = document.getElementById('counter-donors');
  const counterHospitals = document.getElementById('counter-hospitals');
  if (counterDonors) counterDonors.textContent = `${donorsList.length}+`;
  if (counterHospitals) counterHospitals.textContent = `${HOSPITALS.length}+`;
}

/**
 * Handles SPA navigation across sections
 */
function setupNavigation() {
  // Mobile Hamburger Toggle
  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  // Handle all elements with [data-navigate]
  document.querySelectorAll('[data-navigate]').forEach(elem => {
    elem.addEventListener('click', (e) => {
      e.preventDefault();
      const targetSection = elem.getAttribute('data-navigate');
      navigateToSection(targetSection);
      navMenu.classList.remove('open');
    });
  });

  // SOS Quick Trigger Button on Header
  const sosTriggerBtn = document.getElementById('sos-trigger-btn');
  if (sosTriggerBtn) {
    sosTriggerBtn.addEventListener('click', (e) => {
      e.preventDefault();
      navigateToSection('ambulance');
      showToast('Redirected to Emergency Ambulance Dispatch Hotline', 'success');
    });
  }
}

function navigateToSection(sectionId) {
  const targetId = `section-${sectionId}`;
  const sections = document.querySelectorAll('.page-section');
  const navLinks = document.querySelectorAll('.nav-link');

  let found = false;
  sections.forEach(sec => {
    if (sec.id === targetId) {
      sec.classList.add('active');
      found = true;
    } else {
      sec.classList.remove('active');
    }
  });

  if (!found) {
    document.getElementById('section-home').classList.add('active');
  }

  // Update nav link active state
  navLinks.forEach(link => {
    if (link.getAttribute('data-navigate') === sectionId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Scroll to top of content
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * ==============================================================================
 * MODULE 1: BLOOD DONOR MANAGEMENT
 * ==============================================================================
 */
function setupDonorsModule() {
  renderDonors(donorsList);

  // Filter Event Listeners
  filterBloodGroup.addEventListener('change', applyDonorFilters);
  filterDonorCity.addEventListener('input', applyDonorFilters);

  resetDonorFilterBtn.addEventListener('click', () => {
    filterBloodGroup.value = 'ALL';
    filterDonorCity.value = '';
    renderDonors(donorsList);
    showToast('Blood donor filters reset', 'success');
  });

  // Modal open trigger
  openRegisterDonorBtn.addEventListener('click', () => {
    openModal(donorModal);
  });

  // Form submission
  donorRegisterForm.addEventListener('submit', handleDonorRegistration);
}

function applyDonorFilters() {
  const selectedGroup = filterBloodGroup.value;
  const searchCity = filterDonorCity.value.trim().toLowerCase();

  const filtered = donorsList.filter(donor => {
    const matchesGroup = (selectedGroup === 'ALL' || donor.bloodGroup === selectedGroup);
    const matchesCity = (searchCity === '' || donor.city.toLowerCase().includes(searchCity));
    return matchesGroup && matchesCity;
  });

  renderDonors(filtered);
}

function renderDonors(list) {
  donorsContainer.innerHTML = '';

  if (list.length === 0) {
    donorsContainer.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; background: #ffffff; border-radius: 16px; border: 1px solid var(--border-light);">
        <i class="fa-solid fa-droplet-slash" style="font-size: 3rem; color: #cbd5e1; margin-bottom: 1rem;"></i>
        <h3 style="font-size: 1.25rem; margin-bottom: 0.5rem;">No Blood Donors Match Your Filter</h3>
        <p style="color: var(--text-muted); font-size: 0.9rem;">Try selecting "All Blood Groups" or search for a broader city name.</p>
      </div>
    `;
    return;
  }

  list.forEach(donor => {
    const card = document.createElement('div');
    card.className = 'donor-card';
    card.innerHTML = `
      <div class="donor-card-top">
        <div class="donor-avatar-group">
          <div class="donor-blood-badge">${escapeHtml(donor.bloodGroup)}</div>
          <div class="donor-title">
            <h4>${escapeHtml(donor.name)}</h4>
            <span class="donor-city"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(donor.city)}</span>
          </div>
        </div>
        <span class="donor-status-tag ${donor.isDemo ? 'tag-demo' : 'tag-available'}">
          ${donor.isDemo ? 'Sample Record' : 'Verified'}
        </span>
      </div>

      <div class="donor-meta-list">
        <div class="donor-meta-row">
          <span>Age:</span>
          <strong>${donor.age || 24} Years</strong>
        </div>
        <div class="donor-meta-row">
          <span>Status:</span>
          <strong class="text-green"><i class="fa-solid fa-circle-check"></i> Eligible to Donate</strong>
        </div>
        <div class="donor-meta-row">
          <span>Registered:</span>
          <span>${donor.registeredDate || 'Recent'}</span>
        </div>
      </div>

      <div class="donor-actions">
        <a href="tel:${escapeHtml(donor.phone)}" class="btn-donor-call">
          <i class="fa-solid fa-phone"></i> Call Donor (${escapeHtml(donor.phone)})
        </a>
        <button class="btn-donor-delete" onclick="promptDeleteDonor('${donor.id}', '${escapeHtml(donor.name)}')" title="Remove this record">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `;
    donorsContainer.appendChild(card);
  });
}

function handleDonorRegistration(e) {
  e.preventDefault();

  const name = document.getElementById('reg-donor-name').value.trim();
  const bloodGroup = document.getElementById('reg-donor-blood').value;
  const city = document.getElementById('reg-donor-city').value.trim();
  const phone = document.getElementById('reg-donor-phone').value.trim();
  const age = parseInt(document.getElementById('reg-donor-age').value, 10);
  const consent = document.getElementById('reg-donor-consent').checked;

  if (!name || !bloodGroup || !city || !phone || !consent) {
    showToast('Please fill out all mandatory fields and confirm consent.', 'error');
    return;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    showToast('Please enter a valid 10-digit mobile number.', 'error');
    return;
  }

  const newDonor = {
    id: 'donor-' + Date.now(),
    name,
    bloodGroup,
    city,
    phone,
    age,
    isDemo: false,
    status: 'Available',
    registeredDate: new Date().toISOString().split('T')[0]
  };

  // Add to beginning of array
  donorsList.unshift(newDonor);
  localStorage.setItem(STORAGE_KEYS.DONORS, JSON.stringify(donorsList));
  localStorage.setItem(STORAGE_KEYS.USER_DONOR_ID, newDonor.id);

  closeModal(donorModal);
  donorRegisterForm.reset();

  renderDonors(donorsList);
  updateHeroCounters();
  renderUserDonorStatus();
  showToast(`Congratulations ${name}! You are registered as a ${bloodGroup} blood donor.`, 'success');
}

window.promptDeleteDonor = function (donorId, donorName) {
  pendingDeleteId = donorId;
  const modalMsg = document.getElementById('delete-modal-message');
  modalMsg.textContent = `Are you sure you want to remove the record for "${donorName}"? This action cannot be undone.`;
  openModal(deleteModal);
};

confirmDeleteBtn.addEventListener('click', () => {
  if (pendingDeleteId) {
    donorsList = donorsList.filter(d => d.id !== pendingDeleteId);
    localStorage.setItem(STORAGE_KEYS.DONORS, JSON.stringify(donorsList));

    const userDonorId = localStorage.getItem(STORAGE_KEYS.USER_DONOR_ID);
    if (userDonorId === pendingDeleteId) {
      localStorage.removeItem(STORAGE_KEYS.USER_DONOR_ID);
    }

    renderDonors(donorsList);
    updateHeroCounters();
    renderUserDonorStatus();
    closeModal(deleteModal);
    pendingDeleteId = null;
    showToast('Donor record removed successfully.', 'success');
  }
});

/**
 * ==============================================================================
 * MODULE 2: HOSPITAL FINDER
 * ==============================================================================
 */
function setupHospitalsModule() {
  renderHospitals(HOSPITALS);

  searchHospitalQuery.addEventListener('input', applyHospitalFilters);
  filterHospitalCity.addEventListener('change', applyHospitalFilters);

  resetHospitalFilterBtn.addEventListener('click', () => {
    searchHospitalQuery.value = '';
    filterHospitalCity.value = 'ALL';
    renderHospitals(HOSPITALS);
    showToast('Hospital filters reset', 'success');
  });
}

function applyHospitalFilters() {
  const query = searchHospitalQuery.value.trim().toLowerCase();
  const city = filterHospitalCity.value;

  const filtered = HOSPITALS.filter(hosp => {
    const matchesCity = (city === 'ALL' || hosp.city === city);
    const matchesQuery = query === '' || 
      hosp.name.toLowerCase().includes(query) ||
      hosp.area.toLowerCase().includes(query) ||
      hosp.specialties.some(s => s.toLowerCase().includes(query));
    return matchesCity && matchesQuery;
  });

  renderHospitals(filtered);
}

function renderHospitals(list) {
  hospitalsContainer.innerHTML = '';

  if (list.length === 0) {
    hospitalsContainer.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; background: #ffffff; border-radius: 16px; border: 1px solid var(--border-light);">
        <i class="fa-solid fa-hospital-user" style="font-size: 3rem; color: #cbd5e1; margin-bottom: 1rem;"></i>
        <h3 style="font-size: 1.25rem; margin-bottom: 0.5rem;">No Hospitals Match Your Query</h3>
        <p style="color: var(--text-muted); font-size: 0.9rem;">Try selecting "All Cities" or searching by specialty such as "Trauma" or "Cardiac".</p>
      </div>
    `;
    return;
  }

  list.forEach(hosp => {
    const card = document.createElement('div');
    card.className = 'hospital-card';

    const tagsHtml = hosp.specialties.map(spec => `
      <span class="spec-tag ${spec.toLowerCase().includes('trauma') || spec.toLowerCase().includes('casualty') ? 'tag-emergency' : ''}">
        ${escapeHtml(spec)}
      </span>
    `).join('');

    const mapQuery = encodeURIComponent(`${hosp.name}, ${hosp.area}`);

    card.innerHTML = `
      <div class="hospital-header">
        <div class="hospital-icon">
          <i class="fa-solid fa-hospital"></i>
        </div>
        <div class="hospital-title">
          <h3>${escapeHtml(hosp.name)}</h3>
          <span class="hospital-location"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(hosp.area)}</span>
        </div>
      </div>

      <div class="specialties-tags">
        ${tagsHtml}
      </div>

      <div class="hospital-contact-block">
        <span><strong>24/7 Casualty Desk:</strong></span>
        <span class="text-blue font-bold">${escapeHtml(hosp.emergencyPhone || hosp.phone)}</span>
      </div>

      <div class="hospital-actions">
        <a href="tel:${escapeHtml(hosp.emergencyPhone || hosp.phone)}" class="btn-hospital-call">
          <i class="fa-solid fa-phone-volume"></i> Call Casualty Desk
        </a>
        <a href="https://www.google.com/maps/search/?api=1&query=${mapQuery}" target="_blank" rel="noopener noreferrer" class="btn-hospital-map">
          <i class="fa-solid fa-diamond-turn-right text-blue"></i> Directions
        </a>
      </div>
    `;
    hospitalsContainer.appendChild(card);
  });
}

/**
 * ==============================================================================
 * MODULE 3: AMBULANCE ASSISTANCE
 * ==============================================================================
 */
function setupAmbulanceModule() {
  renderAmbulances(AMBULANCE_FLEETS);

  ambulanceCitySelect.addEventListener('change', (e) => {
    const city = e.target.value;
    if (city === 'ALL') {
      renderAmbulances(AMBULANCE_FLEETS);
    } else {
      const filtered = AMBULANCE_FLEETS.filter(f => f.city === city);
      renderAmbulances(filtered);
    }
  });
}

function renderAmbulances(list) {
  ambulanceContainer.innerHTML = '';

  list.forEach(fleet => {
    const card = document.createElement('div');
    card.className = 'amb-fleet-card';

    const capList = fleet.capabilities.map(c => `<li><i class="fa-solid fa-check text-green"></i> ${escapeHtml(c)}</li>`).join('');

    card.innerHTML = `
      <div class="fleet-title-row">
        <h4>${escapeHtml(fleet.name)}</h4>
        <span class="fleet-city-pill">${escapeHtml(fleet.city)}</span>
      </div>
      <p style="font-size: 0.8rem; color: var(--accent-amber); font-weight: 700;">${escapeHtml(fleet.type)}</p>
      <ul class="fleet-features" style="list-style: none; padding-left: 0; line-height: 1.5;">
        ${capList}
      </ul>
      <a href="tel:${escapeHtml(fleet.phone)}" class="fleet-phone-link">
        <i class="fa-solid fa-phone"></i> Dial Hotline (${escapeHtml(fleet.phone)})
      </a>
    `;
    ambulanceContainer.appendChild(card);
  });
}

/**
 * ==============================================================================
 * MODULE 4: EMERGENCY CONTACTS DIRECTORY
 * ==============================================================================
 */
function setupContactsModule() {
  contactsContainer.innerHTML = '';

  EMERGENCY_CONTACTS.forEach(contact => {
    const card = document.createElement('div');
    card.className = 'contact-card';
    card.innerHTML = `
      <div class="contact-info">
        <span class="contact-number-badge">${escapeHtml(contact.number)}</span>
        <h4>${escapeHtml(contact.name)}</h4>
        <p>${escapeHtml(contact.desc)}</p>
      </div>
      <a href="tel:${escapeHtml(contact.number)}" class="btn-contact-dial" title="Dial ${escapeHtml(contact.number)} directly">
        <i class="fa-solid fa-phone"></i>
      </a>
    `;
    contactsContainer.appendChild(card);
  });
}

/**
 * ==============================================================================
 * MODULE 5: USER DASHBOARD & PROFILE
 * ==============================================================================
 */
function setupDashboardModule() {
  loadUserProfile();
  renderUserDonorStatus();

  profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const profile = {
      name: document.getElementById('prof-name').value.trim(),
      bloodGroup: document.getElementById('prof-blood').value,
      city: document.getElementById('prof-city').value.trim(),
      phone: document.getElementById('prof-phone').value.trim(),
      ice: document.getElementById('prof-ice').value.trim()
    };

    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    showToast('Personal Emergency Profile saved to LocalStorage!', 'success');
  });

  // Reset to default demo data
  btnSeedData.addEventListener('click', () => {
    localStorage.setItem(STORAGE_KEYS.DONORS, JSON.stringify(DEFAULT_DONORS));
    donorsList = [...DEFAULT_DONORS];
    renderDonors(donorsList);
    updateHeroCounters();
    renderUserDonorStatus();
    showToast('Demonstration data restored to initial state.', 'success');
  });

  // Clear all data
  btnClearAll.addEventListener('click', () => {
    if (confirm('Clear all demo donors, profile details, and cached data from browser?')) {
      localStorage.clear();
      donorsList = [];
      renderDonors(donorsList);
      updateHeroCounters();
      renderUserDonorStatus();
      profileForm.reset();
      showToast('All LocalStorage data cleared.', 'success');
    }
  });
}

function loadUserProfile() {
  const stored = localStorage.getItem(STORAGE_KEYS.PROFILE);
  if (stored) {
    try {
      const p = JSON.parse(stored);
      document.getElementById('prof-name').value = p.name || '';
      document.getElementById('prof-blood').value = p.bloodGroup || '';
      document.getElementById('prof-city').value = p.city || '';
      document.getElementById('prof-phone').value = p.phone || '';
      document.getElementById('prof-ice').value = p.ice || '';
    } catch (e) {
      console.error(e);
    }
  }
}

function renderUserDonorStatus() {
  const userDonorId = localStorage.getItem(STORAGE_KEYS.USER_DONOR_ID);
  const myDonorRecord = userDonorId ? donorsList.find(d => d.id === userDonorId) : null;

  if (myDonorRecord) {
    userDonorStatusBox.innerHTML = `
      <div class="user-status-card">
        <div class="user-status-row">
          <div>
            <h4 style="font-size: 1.1rem; margin-bottom: 2px;">${escapeHtml(myDonorRecord.name)}</h4>
            <span style="font-size: 0.85rem; color: var(--text-muted);"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(myDonorRecord.city)} &bull; ${escapeHtml(myDonorRecord.phone)}</span>
          </div>
          <div class="donor-blood-badge" style="width: 44px; height: 44px; font-size: 1.1rem;">
            ${escapeHtml(myDonorRecord.bloodGroup)}
          </div>
        </div>
        <div style="font-size: 0.82rem; color: var(--accent-green); font-weight: 600;">
          <i class="fa-solid fa-circle-check"></i> Actively Listed on LIFELINE Donor Network
        </div>
        <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem;">
          <button class="btn-secondary-sm" onclick="promptDeleteDonor('${myDonorRecord.id}', '${escapeHtml(myDonorRecord.name)}')">
            <i class="fa-solid fa-user-xmark text-red"></i> Withdraw Donor Listing
          </button>
        </div>
      </div>
    `;
  } else {
    userDonorStatusBox.innerHTML = `
      <div class="user-status-empty">
        <i class="fa-solid fa-hand-holding-heart"></i>
        <p>You have not registered as a voluntary blood donor yet.</p>
        <button class="btn-primary-red" onclick="document.getElementById('open-register-donor-btn').click(); navigateToSection('donors');">
          <i class="fa-solid fa-plus"></i> Register as a Donor Now
        </button>
      </div>
    `;
  }
}

/**
 * ==============================================================================
 * MODULE 6: VIVA ACCORDIONS
 * ==============================================================================
 */
function setupAccordions() {
  const accordionBtns = document.querySelectorAll('.accordion-btn');
  accordionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      item.classList.toggle('active');
    });
  });
}

/**
 * ==============================================================================
 * MODALS & TOAST ALERTS HELPERS
 * ==============================================================================
 */
function setupModals() {
  closeDonorModalBtn.addEventListener('click', () => closeModal(donorModal));
  cancelDonorModalBtn.addEventListener('click', () => closeModal(donorModal));

  closeDeleteModalBtn.addEventListener('click', () => closeModal(deleteModal));
  cancelDeleteBtn.addEventListener('click', () => closeModal(deleteModal));

  // Close when clicking outside dialog
  window.addEventListener('click', (e) => {
    if (e.target === donorModal) closeModal(donorModal);
    if (e.target === deleteModal) closeModal(deleteModal);
  });
}

function openModal(modal) {
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast-msg toast-${type}`;
  
  const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';
  toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${escapeHtml(message)}</span>`;
  
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function escapeHtml(str) {
  if (typeof str !== 'string') return str;
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
