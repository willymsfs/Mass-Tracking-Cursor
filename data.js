// Mass Intention Tracking System - Data Structure
// All mass receipts and fixed dates as per requirements

// Mass Receipts Data - Organized by reception date for proper sequencing
const MASS_RECEIPTS = [
    {
        id: 'batch_2018_01',
        date: '2018-01-03',
        source: 'Province',
        totalMasses: 300,
        currentSerial: 300,
        remainingMasses: 300,
        isActive: false,
        isCompleted: false,
        description: 'Province Intentions - January 2018',
        receptionOrder: 1,
        year: 2018,
        sequence: 1
    },
    {
        id: 'batch_2019_01',
        date: '2019-02-12',
        source: 'Province',
        totalMasses: 300,
        currentSerial: 300,
        remainingMasses: 300,
        isActive: false,
        isCompleted: false,
        description: 'Province Intentions - February 2019',
        receptionOrder: 2,
        year: 2019,
        sequence: 1
    },
    {
        id: 'batch_2020_01',
        date: '2020-12-22',
        source: 'Province',
        totalMasses: 300,
        currentSerial: 300,
        remainingMasses: 300,
        isActive: false,
        isCompleted: false,
        description: 'Province Intentions - December 2020',
        receptionOrder: 3,
        year: 2020,
        sequence: 1
    },
    {
        id: 'batch_2022_01',
        date: '2022-01-26',
        source: 'Province',
        totalMasses: 300,
        currentSerial: 300,
        remainingMasses: 300,
        isActive: false,
        isCompleted: false,
        description: 'Province Intentions - January 2022',
        receptionOrder: 4,
        year: 2022,
        sequence: 1
    },
    {
        id: 'batch_2022_02',
        date: '2022-06-05',
        source: 'Generalate',
        totalMasses: 100,
        currentSerial: 100,
        remainingMasses: 100,
        isActive: false,
        isCompleted: false,
        description: 'Generalate Intentions - June 2022',
        receptionOrder: 5,
        year: 2022,
        sequence: 2
    },
    {
        id: 'batch_2023_01',
        date: '2023-08-23',
        source: 'Province',
        totalMasses: 300,
        currentSerial: 300,
        remainingMasses: 300,
        isActive: false,
        isCompleted: false,
        description: 'Province Intentions - August 2023',
        receptionOrder: 6,
        year: 2023,
        sequence: 1
    },
    {
        id: 'batch_2024_01',
        date: '2024-06-29',
        source: 'Province',
        totalMasses: 300,
        currentSerial: 300,
        remainingMasses: 300,
        isActive: true,
        isCompleted: false,
        description: 'Province Intentions - June 2024',
        receptionOrder: 7,
        year: 2024,
        sequence: 1
    },
    {
        id: 'batch_2025_01',
        date: '2025-07-13',
        source: 'Province',
        totalMasses: 300,
        currentSerial: 300,
        remainingMasses: 300,
        isActive: false,
        isCompleted: false,
        description: 'Province Intentions - July 2025',
        receptionOrder: 8,
        year: 2025,
        sequence: 1
    }
];

// Fixed Date Masses - These cannot be moved
const FIXED_DATES = {
    // SFS Feast Day
    'sfs_feast': {
        month: 0, // January
        day: 24,
        intention: 'SFS Feast Day',
        type: 'fixed',
        priority: 1
    },
    // Congregation Intentions
    'congregation_sept_15': {
        month: 8, // September
        day: 15,
        intention: 'Intentions of the Congregation',
        type: 'fixed',
        priority: 1
    },
    'congregation_sept_30': {
        month: 8, // September
        day: 30,
        intention: 'Intentions of the Congregation',
        type: 'fixed',
        priority: 1
    },
    // Year End Thanksgiving
    'thanksgiving': {
        month: 11, // December
        day: 31,
        intention: 'Thanksgiving Mass for the year ending to God',
        type: 'fixed',
        priority: 1
    }
};

// Personal Mass Intentions - Birthday and Anniversary Masses (Celebrated Every Year)
const PERSONAL_INTENTIONS = {
    // January
    'ordination_anniversary': {
        month: 0,
        day: 18,
        intention: "My Ordination Anniversary Mass",
        type: 'personal',
        category: 'anniversary'
    },
    'gladwin_birthday': {
        month: 0,
        day: 18,
        intention: "Gladwin's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },

    // February
    'dominic_birthday': {
        month: 1,
        day: 16,
        intention: "Dominic's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },
    'savio_vaz_birthday': {
        month: 1,
        day: 24,
        intention: "Savio Vaz's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },

    // March
    'paritosh_birthday': {
        month: 2,
        day: 2,
        intention: "Paritosh's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },
    'shlok_birthday': {
        month: 2,
        day: 16,
        intention: "Shlok's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },
    'shrawiya_birthday': {
        month: 2,
        day: 27,
        intention: "Shrawiya's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },

    // April
    'rutuj_birthday': {
        month: 3,
        day: 10,
        intention: "Rutuj's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },
    'elizabeth_aunty_birthday': {
        month: 3,
        day: 17,
        intention: "Elizabeth Aunty's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },

    // May
    'sophie_birthday': {
        month: 4,
        day: 4,
        intention: "Sophie's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },

    // June
    'girish_mahajan_birthday': {
        month: 5,
        day: 3,
        intention: "Girish Mahajan's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },
    'jennifer_sonawane_birthday': {
        month: 5,
        day: 11,
        intention: "Jennifer Sonawane's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },
    'aviral_sonawane_birthday': {
        month: 5,
        day: 16,
        intention: "Aviral Sonawane's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },

    // July
    'eshban_birthday': {
        month: 6,
        day: 1,
        intention: "Eshban's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },

    // August
    'vijay_sonawane_birthday': {
        month: 7,
        day: 13,
        intention: "Vijay Sonawane's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },
    'sr_synthia_birthday': {
        month: 7,
        day: 16,
        intention: "Sr. Synthia's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },
    'abigail_aliza_birthday': {
        month: 7,
        day: 18,
        intention: "Abigail and Aliza's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },
    'dada_death_anniversary': {
        month: 7,
        day: 27,
        intention: "Dada's Death Anniversary Mass",
        type: 'personal',
        category: 'anniversary'
    },

    // September
    'daddy_birthday': {
        month: 8,
        day: 7,
        intention: "Daddy's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },
    'theodore_birthday_sep': {
        month: 8,
        day: 11,
        intention: "Theodore's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },
    'mummy_birthday': {
        month: 8,
        day: 17,
        intention: "Mummy's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },
    'vijay_joseph_birthday': {
        month: 8,
        day: 30,
        intention: "Vijay Joseph's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },

    // October
    'flory_vaz_birthday': {
        month: 9,
        day: 12,
        intention: "Flory Vaz's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },
    'philip_uncle_birthday': {
        month: 9,
        day: 20,
        intention: "Philip Uncle's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },
    'prince_birthday': {
        month: 9,
        day: 30,
        intention: "Prince's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },

    // November
    'theodore_birthday_nov': {
        month: 10,
        day: 11,
        intention: "Theodore's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },
    'anaya_birthday': {
        month: 10,
        day: 12,
        intention: "Anaya's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },
    'carmel_birthday': {
        month: 10,
        day: 20,
        intention: "Carmel's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },

    // December
    'sr_sherly_birthday': {
        month: 11,
        day: 1,
        intention: "Sr. Sherly's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    },
    'mummy_death_anniversary': {
        month: 11,
        day: 18,
        intention: "Mummy's Death Anniversary Mass",
        type: 'personal',
        category: 'anniversary'
    },
    'seeba_birthday': {
        month: 11,
        day: 20,
        intention: "Seeba's Birthday Mass",
        type: 'personal',
        category: 'birthday'
    }
};

// Deceased Members List - Missionaries of St. Francis de Sales (2016-2024)
const DECEASED_MEMBERS = [
    // 2016
    { sno: 1, name: 'Fr. Varghese Elanjipuram', deathDate: '2016-01-07', year: 2016, province: 'Unknown' },
    { sno: 2, name: 'Fr. Panthalany Varkey', deathDate: '2016-02-22', year: 2016, province: 'Unknown' },
    { sno: 3, name: 'Fr. Chempalakunnel Kurian', deathDate: '2016-03-16', year: 2016, province: 'Unknown' },
    { sno: 4, name: 'Fr. William John D\'Silva', deathDate: '2016-03-21', year: 2016, province: 'Unknown' },
    { sno: 5, name: 'Fr. Joseph T. P. Thalachirakuzhiyil', deathDate: '2016-04-03', year: 2016, province: 'Unknown' },
    { sno: 6, name: 'Fr. John Rodrigues', deathDate: '2016-05-13', year: 2016, province: 'Brazil Province' },
    { sno: 7, name: 'Fr. G. Dominic Savio', deathDate: '2016-07-01', year: 2016, province: 'South-East Province' },
    { sno: 8, name: 'Fr. Jose Thenganakunnel', deathDate: '2016-07-16', year: 2016, province: 'North-East Province' },
    { sno: 9, name: 'Fr. Melchiades Dalgado', deathDate: '2016-07-24', year: 2016, province: 'Nagpur Province' },
    { sno: 10, name: 'Fr. Alexander Kottathil', deathDate: '2016-08-07', year: 2016, province: 'Vizag Province' },
    { sno: 11, name: 'Bro. George Clement Anthony', deathDate: '2016-08-29', year: 2016, province: 'Pune Province' },
    { sno: 12, name: 'Fr. Sayu Cheruvil', deathDate: '2016-08-31', year: 2016, province: 'Nagpur Province' },
    { sno: 13, name: 'Fr. Annem Joji Reddy', deathDate: '2016-08-31', year: 2016, province: 'Vizag Province' },
    { sno: 14, name: 'Fr. Luke Cheruvil', deathDate: '2016-10-05', year: 2016, province: 'Visakhapatnam Province' },
    { sno: 15, name: 'Fr. John De Vore', deathDate: '2016-11-23', year: 2016, province: 'USA Vice Province' },
    { sno: 16, name: 'Bro. Job Poovathumootil', deathDate: '2016-11-26', year: 2016, province: 'Vizag Province' },
    { sno: 17, name: 'Fr. Louis Brugger', deathDate: '2016-11-30', year: 2016, province: 'Franco-Swiss Province' },

    // 2017
    { sno: 18, name: 'Fr. Simon William Rodrigues', deathDate: '2017-01-17', year: 2017, province: 'Pune Province' },
    { sno: 19, name: 'Fr. Camile Meynet', deathDate: '2017-01-23', year: 2017, province: 'Franco-Swiss Province' },
    { sno: 20, name: 'Fr. George Nellikunnel', deathDate: '2017-01-26', year: 2017, province: 'Vizag Province' },
    { sno: 21, name: 'Fr. Zacharias Mannukuzhuzhumpil', deathDate: '2017-01-26', year: 2017, province: 'Vizag Province' },
    { sno: 22, name: 'Fr. Ephrem Velamparambil', deathDate: '2017-01-29', year: 2017, province: 'Vizag Province' },
    { sno: 23, name: 'Bro. Antony Chalackal', deathDate: '2017-06-04', year: 2017, province: 'Nagpur Province' },
    { sno: 24, name: 'Fr. Antony Lopez', deathDate: '2017-09-01', year: 2017, province: 'Pune Province' },
    { sno: 25, name: 'Fr. Théodore Vannay', deathDate: '2017-09-12', year: 2017, province: 'Franco-Swiss Province' },

    // 2018
    { sno: 26, name: 'Fr. André Kieffer', deathDate: '2018-01-08', year: 2018, province: 'Franco-Swiss Province' },
    { sno: 27, name: 'Fr. O. V. Zacherias', deathDate: '2018-01-09', year: 2018, province: 'Southwest India Province' },
    { sno: 28, name: 'His Grace Rt. Rev. Dr. K. Mariadas', deathDate: '2018-02-26', year: 2018, province: 'Vizag Province' },
    { sno: 29, name: 'Fr. S. Pilavendran', deathDate: '2018-03-22', year: 2018, province: 'Southeast India Province' },
    { sno: 30, name: 'Fr. Thomas Illikkattil', deathDate: '2018-03-24', year: 2018, province: 'Southwest India Province' },
    { sno: 31, name: 'Bro. Jacob Vattachira', deathDate: '2018-04-09', year: 2018, province: 'Vizag Province' },

    // 2019
    { sno: 32, name: 'Fr. Joseph Kunnappally', deathDate: '2019-01-08', year: 2019, province: 'East Africa Province' },
    { sno: 33, name: 'Fr. Abraham Puthussery', deathDate: '2019-01-29', year: 2019, province: 'Southwest India Province' },
    { sno: 34, name: 'Fr. P.C. Paul', deathDate: '2019-02-24', year: 2019, province: 'Nagpur Province' },
    { sno: 35, name: 'Fr. Stephen Marayikulam (Jr.)', deathDate: '2019-03-06', year: 2019, province: 'Northeast India Province' },
    { sno: 36, name: 'Fr. Joseph Vichatt', deathDate: '2019-03-06', year: 2019, province: 'Visakhapatnam Province' },
    { sno: 37, name: 'Bro. Emmanuel Cyrille Etaba Bivina', deathDate: '2019-03-26', year: 2019, province: 'Chad-Cameroon Delegation' },
    { sno: 38, name: 'Fr. Anthony D\'Souza (Sr.)', deathDate: '2019-04-21', year: 2019, province: 'Pune Province' },
    { sno: 39, name: 'Fr. Armind Nazareth', deathDate: '2019-05-02', year: 2019, province: 'Pune Province' },
    { sno: 40, name: 'Fr. Xavier Michael', deathDate: '2019-05-25', year: 2019, province: 'Vizag Province' },
    { sno: 41, name: 'Fr. Wilson Kottam', deathDate: '2019-11-07', year: 2019, province: 'Southwest India Province' },
    { sno: 42, name: 'Fr. Michael D\'Souza', deathDate: '2019-11-21', year: 2019, province: 'Nagpur Province' },
    { sno: 43, name: 'Fr. Mathew Kalathungal', deathDate: '2019-11-22', year: 2019, province: 'Southwest India Province' },

    // 2020
    { sno: 44, name: 'Fr. Antony Mookenthottam', deathDate: '2020-01-03', year: 2020, province: 'Southwest India Province' },
    { sno: 45, name: 'Fr. Daniel Alfonso', deathDate: '2020-03-15', year: 2020, province: 'Pune Province' },
    { sno: 46, name: 'Fr. Kurian Cheriankalayil', deathDate: '2020-07-15', year: 2020, province: 'Vizag Province' },
    { sno: 47, name: 'Fr. Martin Griffin', deathDate: '2020-08-18', year: 2020, province: 'Province of England' },
    { sno: 48, name: 'Fr. Mathew Chavely', deathDate: '2020-09-05', year: 2020, province: 'East Africa Province' },
    { sno: 49, name: 'Fr. Thomas Vadkumpadam', deathDate: '2020-10-06', year: 2020, province: 'Nagpur Province' },
    { sno: 50, name: 'Fr. Julian Kodigandala', deathDate: '2020-10-09', year: 2020, province: 'Visakhapatnam Province' },
    { sno: 51, name: 'Fr. Pakki Devadas', deathDate: '2020-10-17', year: 2020, province: 'Visakhapatnam Province' },
    { sno: 52, name: 'Fr. Paul Ernest Vulliod', deathDate: '2020-11-04', year: 2020, province: 'Franco-Swiss Province' },
    { sno: 53, name: 'Fr. Jules Seppy', deathDate: '2020-11-10', year: 2020, province: 'Franco-Swiss Province' },

    // 2021
    { sno: 54, name: 'Bro. Raphael Xalao', deathDate: '2021-01-04', year: 2021, province: 'Nagpur Province' },
    { sno: 55, name: 'Fr. Alwyn Zothansanga', deathDate: '2021-01-22', year: 2021, province: 'Guwahati Province' },
    { sno: 56, name: 'Fr. Joseph Salvador Denis', deathDate: '2021-03-27', year: 2021, province: 'Nagpur Province' },
    { sno: 57, name: 'Bro. Mathew Thudianplackal', deathDate: '2021-04-01', year: 2021, province: 'Visakhapatnam Province' },
    { sno: 58, name: 'Fr. Rijo Francis Mechery', deathDate: '2021-05-12', year: 2021, province: 'Nagpur Province' },
    { sno: 59, name: 'Fr. Joseph Edacherry Pauvath', deathDate: '2021-05-17', year: 2021, province: 'Visakhapatnam Province' },
    { sno: 60, name: 'Fr. Thomas Vazhayil', deathDate: '2021-06-08', year: 2021, province: 'Visakhapatnam Province' },
    { sno: 61, name: 'Fr. Anish Mundiyanickal', deathDate: '2021-06-09', year: 2021, province: 'South-West Province' },
    { sno: 62, name: 'Fr. Sean Fleury', deathDate: '2021-08-05', year: 2021, province: 'English Province' },
    { sno: 63, name: 'Fr. Varghese Puthuparampil', deathDate: '2021-08-30', year: 2021, province: 'South-West Province' },
    { sno: 64, name: 'Fr. Devasia Ayalukkunnel', deathDate: '2021-08-30', year: 2021, province: 'Visakhapatnam Province' },
    { sno: 65, name: 'Fr. Augustine Olickal', deathDate: '2021-11-27', year: 2021, province: 'Visakhapatnam Province' },
    { sno: 66, name: 'Bro. Michael Olickal', deathDate: '2021-12-12', year: 2021, province: 'Visakhapatnam Province' },

    // 2022
    { sno: 67, name: 'Fr. Claude Morel', deathDate: '2022-01-15', year: 2022, province: 'Franco-Swiss Province' },
    { sno: 68, name: 'Fr. Sushant Mantri', deathDate: '2022-01-16', year: 2022, province: 'Pune Province' },
    { sno: 69, name: 'Fr. Emile Mayoraz', deathDate: '2022-01-30', year: 2022, province: 'Franco-Swiss Province' },
    { sno: 70, name: 'Fr. Mathew Alapatt', deathDate: '2022-03-17', year: 2022, province: 'Visakhapatnam Province' },
    { sno: 71, name: 'Fr. Philip Souriamkuzhy', deathDate: '2022-03-31', year: 2022, province: 'Visakhapatnam Province' },
    { sno: 72, name: 'Fr. Sudhir John Kullu', deathDate: '2022-05-18', year: 2022, province: 'Dibrugarh Province' },
    { sno: 73, name: 'Fr. Sebastian Kuzhupuil', deathDate: '2022-06-26', year: 2022, province: 'East Africa Province' },
    { sno: 74, name: 'Fr. Mathew Mannukuzhumpil', deathDate: '2022-08-08', year: 2022, province: 'Visakhapatnam Province' },
    { sno: 75, name: 'Fr. Ganji Bala Joji', deathDate: '2022-10-16', year: 2022, province: 'Visakhapatnam Province' },
    { sno: 76, name: 'Fr. Francis Stephen', deathDate: '2022-10-20', year: 2022, province: 'Visakhapatnam Province' },
    { sno: 77, name: 'Fr. Tomy Thekkel', deathDate: '2022-11-10', year: 2022, province: 'Dibrugarh Province' },
    { sno: 78, name: 'Fr. Thomas Kizhakkayil', deathDate: '2022-11-13', year: 2022, province: 'Visakhapatnam Province' },
    { sno: 79, name: 'Fr. Noel Rebello', deathDate: '2022-12-02', year: 2022, province: 'Pune Province' },

    // 2023
    { sno: 80, name: 'Fr. Reddy Joseph', deathDate: '2023-01-24', year: 2023, province: 'Visakhapatnam Province' },
    { sno: 81, name: 'Fr. Bernard Caszo', deathDate: '2023-03-11', year: 2023, province: 'Visakhapatnam Province' },
    { sno: 82, name: 'Fr. Cyriac Velikkettel', deathDate: '2023-03-24', year: 2023, province: 'Nagpur Province' },
    { sno: 83, name: 'Fr. Aloysius Kuzhuppallil', deathDate: '2023-03-24', year: 2023, province: 'South-West Province' },
    { sno: 84, name: 'Bro. George Ettackakunnel', deathDate: '2023-03-29', year: 2023, province: 'Visakhapatnam Province' },
    { sno: 85, name: 'Fr. Abba M\'toudjiel', deathDate: '2023-04-15', year: 2023, province: 'South-West Province' },
    { sno: 86, name: 'Fr. Jerry Misquith', deathDate: '2023-04-30', year: 2023, province: 'Pune Province' },
    { sno: 87, name: 'Fr. Cyriac Nellikunnel', deathDate: '2023-06-06', year: 2023, province: 'Pune Province' },
    { sno: 88, name: 'Fr. Joseph Pulickal', deathDate: '2023-08-15', year: 2023, province: 'Visakhapatnam Province' },
    { sno: 89, name: 'Fr. Saji Tharayil', deathDate: '2023-08-18', year: 2023, province: 'Guwahati Province' },
    { sno: 90, name: 'Fr. Francis Xavier Narisetty', deathDate: '2023-09-10', year: 2023, province: 'Visakhapatnam Province' },
    { sno: 91, name: 'Fr. Lucien Gurliat', deathDate: '2023-10-27', year: 2023, province: 'Franco-Swiss Province' },
    { sno: 92, name: 'Fr. Peregrino Da\'silva', deathDate: '2023-11-10', year: 2023, province: 'Pune Province' },

    // 2024
    { sno: 93, name: 'Fr. Mariadas Sesetti', deathDate: '2024-01-12', year: 2024, province: 'Visakhapatnam Province' },
    { sno: 94, name: 'Fr. Joseph Charles Pednekar', deathDate: '2024-02-14', year: 2024, province: 'Pune Province' },
    { sno: 95, name: 'Fr. Jose Puthiyaparambil', deathDate: '2024-05-02', year: 2024, province: 'South-West Province' }
];

// Good Friday dates for each year (varies annually)
const GOOD_FRIDAY_DATES = {
    2018: { month: 2, day: 30 }, // March 30, 2018
    2019: { month: 3, day: 19 }, // April 19, 2019
    2020: { month: 3, day: 10 }, // April 10, 2020
    2021: { month: 3, day: 2 },  // April 2, 2021
    2022: { month: 3, day: 15 }, // April 15, 2022
    2023: { month: 3, day: 7 },  // April 7, 2023
    2024: { month: 2, day: 29 }, // March 29, 2024
    2025: { month: 3, day: 18 }  // April 18, 2025
};

// Pre-celebrated Deceased Member Masses (as provided by user)
const PRE_CELEBRATED_DECEASED_MASSES = [
    { deathDate: '07-01-2016', name: 'Fr. Varghese Elanjipuram', massCelebrated: '09-01-2016' },
    { deathDate: '22-02-2016', name: 'Fr. Panthalany Varkey', massCelebrated: '24-02-2016' },
    { deathDate: '16-03-2016', name: 'Fr. Chempalakunnel Kurian', massCelebrated: '18-03-2016' },
    { deathDate: '21-03-2016', name: 'Fr. William John D\'Silva', massCelebrated: '23-03-2016' },
    { deathDate: '03-04-2016', name: 'Fr. Joseph T. P. Thalachirakuzhiyil', massCelebrated: '05-04-2016' },
    { deathDate: '13-05-2016', name: 'Fr. John Rodrigues', massCelebrated: '15-05-2016' },
    { deathDate: '01-07-2016', name: 'Fr. G. Dominic Savio', massCelebrated: '03-07-2016' },
    { deathDate: '16-07-2016', name: 'Fr. Jose Thenganakunnel', massCelebrated: '18-07-2016' },
    { deathDate: '24-07-2016', name: 'Fr. Melchiades Dalgado', massCelebrated: '26-07-2016' },
    { deathDate: '07-08-2016', name: 'Fr. Alexander Kottathil', massCelebrated: '09-08-2016' },
    { deathDate: '29-08-2016', name: 'Bro. George Clement Anthony', massCelebrated: '31-08-2016' },
    { deathDate: '31-08-2016', name: 'Fr. Sayu Cheruvil', massCelebrated: '02-09-2016' },
    { deathDate: '31-08-2016', name: 'Fr. Annem Joji Reddy', massCelebrated: '02-09-2016' },
    { deathDate: '05-10-2016', name: 'Fr. Luke Cheruvil', massCelebrated: '07-10-2016' },
    { deathDate: '23-11-2016', name: 'Fr. John De Vore', massCelebrated: '25-11-2016' },
    { deathDate: '26-11-2016', name: 'Bro. Job Poovathumootil', massCelebrated: '28-11-2016' },
    { deathDate: '30-11-2016', name: 'Fr. Louis Brugger', massCelebrated: '02-12-2016' },
    { deathDate: '17-01-2017', name: 'Fr. Simon William Rodrigues', massCelebrated: '19-01-2017' },
    { deathDate: '23-01-2017', name: 'Fr. Camile Meynet', massCelebrated: '25-01-2017' },
    { deathDate: '26-01-2017', name: 'Fr. George Nellikunnel', massCelebrated: '28-01-2017' },
    { deathDate: '26-01-2017', name: 'Fr. Zacharias Mannukuzhuzhumpil', massCelebrated: '28-01-2017' },
    { deathDate: '29-01-2017', name: 'Fr. Ephrem Velamparambil', massCelebrated: '31-01-2017' },
    { deathDate: '04-06-2017', name: 'Bro. Antony Chalackal', massCelebrated: '06-06-2017' },
    { deathDate: '01-09-2017', name: 'Fr. Antony Lopez', massCelebrated: '03-09-2017' },
    { deathDate: '12-09-2017', name: 'Fr. Théodore Vannay', massCelebrated: '14-09-2017' },
    { deathDate: '08-01-2018', name: 'Fr. André Kieffer', massCelebrated: '10-01-2018' },
    { deathDate: '09-01-2018', name: 'Fr. O. V. Zacherias', massCelebrated: '11-01-2018' },
    { deathDate: '26-02-2018', name: 'His Grace Rt. Rev. Dr. K. Mariadas', massCelebrated: '28-02-2018' },
    { deathDate: '22-03-2018', name: 'Fr. S. Pilavendran', massCelebrated: '24-03-2018' },
    { deathDate: '24-03-2018', name: 'Fr. Thomas Illikkattil', massCelebrated: '26-03-2018' },
    { deathDate: '09-04-2018', name: 'Bro. Jacob Vattachira', massCelebrated: '11-04-2018' },
    { deathDate: '08-01-2019', name: 'Fr. Joseph Kunnappally', massCelebrated: '10-01-2019' },
    { deathDate: '29-01-2019', name: 'Fr. Abraham Puthussery', massCelebrated: '31-01-2019' },
    { deathDate: '24-02-2019', name: 'Fr. P.C. Paul', massCelebrated: '26-02-2019' },
    { deathDate: '06-03-2019', name: 'Fr. Joseph Vichatt', massCelebrated: '08-03-2019' },
    { deathDate: '06-03-2019', name: 'Fr. Stephen Marayikulam (Jr.)', massCelebrated: '08-03-2019' },
    { deathDate: '26-03-2019', name: 'Bro. Emmanuel Cyrille Etaba Bivina', massCelebrated: '28-03-2019' },
    { deathDate: '21-04-2019', name: 'Fr. Anthony D\'Souza (Sr.)', massCelebrated: '23-04-2019' },
    { deathDate: '02-05-2019', name: 'Fr. Armind Nazareth', massCelebrated: '04-05-2019' },
    { deathDate: '25-05-2019', name: 'Fr. Xavier Michael', massCelebrated: '27-05-2019' },
    { deathDate: '07-11-2019', name: 'Fr. Wilson Kottam', massCelebrated: '09-11-2019' },
    { deathDate: '21-11-2019', name: 'Fr. Michael D\'Souza', massCelebrated: '23-11-2019' },
    { deathDate: '22-11-2019', name: 'Fr. Mathew Kalathungal', massCelebrated: '24-11-2019' },
    { deathDate: '03-01-2020', name: 'Fr. Antony Mookenthottam', massCelebrated: '05-01-2020' },
    { deathDate: '15-03-2020', name: 'Fr. Daniel Alfonso', massCelebrated: '17-03-2020' },
    { deathDate: '15-07-2020', name: 'Fr. Kurian Cheriankalayil', massCelebrated: '17-07-2020' },
    { deathDate: '18-08-2020', name: 'Fr. Martin Griffin', massCelebrated: '20-08-2020' },
    { deathDate: '05-09-2020', name: 'Fr. Mathew Chavely', massCelebrated: '07-09-2020' },
    { deathDate: '06-10-2020', name: 'Fr. Thomas Vadkumpadam', massCelebrated: '08-10-2020' },
    { deathDate: '09-10-2020', name: 'Fr. Julian Kodigandala', massCelebrated: '11-10-2020' },
    { deathDate: '17-10-2020', name: 'Fr. Pakki Devadas', massCelebrated: '19-10-2020' },
    { deathDate: '04-11-2020', name: 'Fr. Paul Ernest Vulliod', massCelebrated: '06-11-2020' },
    { deathDate: '10-11-2020', name: 'Fr. Jules Seppy', massCelebrated: '12-11-2020' },
    { deathDate: '04-01-2021', name: 'Bro. Raphael Xalao', massCelebrated: '06-01-2021' },
    { deathDate: '22-01-2021', name: 'Fr. Alwyn Zothansanga', massCelebrated: '24-01-2021' },
    { deathDate: '27-03-2021', name: 'Fr. Joseph Salvador Denis', massCelebrated: '29-03-2021' },
    { deathDate: '01-04-2021', name: 'Bro. Mathew Thudianplackal', massCelebrated: '03-04-2021' },
    { deathDate: '12-05-2021', name: 'Fr. Rijo Francis Mechery', massCelebrated: '14-05-2021' },
    { deathDate: '17-05-2021', name: 'Fr. Joseph Edacherry Pauvath', massCelebrated: '19-05-2021' },
    { deathDate: '08-06-2021', name: 'Fr. Thomas Vazhayil', massCelebrated: '10-06-2021' },
    { deathDate: '09-06-2021', name: 'Fr. Anish Mundiyanickal', massCelebrated: '11-06-2021' },
    { deathDate: '05-08-2021', name: 'Fr. Sean Fleury', massCelebrated: '07-08-2021' },
    { deathDate: '30-08-2021', name: 'Fr. Devasia Ayalukkunnel', massCelebrated: '01-09-2021' },
    { deathDate: '30-08-2021', name: 'Fr. Varghese Puthuparampil', massCelebrated: '01-09-2021' },
    { deathDate: '27-11-2021', name: 'Fr. Augustine Olickal', massCelebrated: '29-11-2021' },
    { deathDate: '12-12-2021', name: 'Bro. Michael Olickal', massCelebrated: '14-12-2021' },
    { deathDate: '15-01-2022', name: 'Fr. Claude Morel', massCelebrated: '17-01-2022' },
    { deathDate: '16-01-2022', name: 'Fr. Sushant Mantri', massCelebrated: '18-01-2022' },
    { deathDate: '30-01-2022', name: 'Fr. Emile Mayoraz', massCelebrated: '01-02-2022' },
    { deathDate: '17-03-2022', name: 'Fr. Mathew Alapatt', massCelebrated: '19-03-2022' },
    { deathDate: '31-03-2022', name: 'Fr. Philip Souriamkuzhy', massCelebrated: '02-04-2022' },
    { deathDate: '18-05-2022', name: 'Fr. Sudhir John Kullu', massCelebrated: '20-05-2022' },
    { deathDate: '26-06-2022', name: 'Fr. Sebastian Kuzhupuil', massCelebrated: '28-06-2022' },
    { deathDate: '08-08-2022', name: 'Fr. Mathew Mannukuzhumpil', massCelebrated: '10-08-2022' },
    { deathDate: '16-10-2022', name: 'Fr. Ganji Bala Joji', massCelebrated: '18-10-2022' },
    { deathDate: '20-10-2022', name: 'Fr. Francis Stephen', massCelebrated: '22-10-2022' },
    { deathDate: '10-11-2022', name: 'Fr. Tomy Thekkel', massCelebrated: '12-11-2022' },
    { deathDate: '13-11-2022', name: 'Fr. Thomas Kizhakkayil', massCelebrated: '15-11-2022' },
    { deathDate: '02-12-2022', name: 'Fr. Noel Rebello', massCelebrated: '04-12-2022' },
    { deathDate: '24-01-2023', name: 'Fr. Reddy Joseph', massCelebrated: '26-01-2023' },
    { deathDate: '11-03-2023', name: 'Fr. Bernard Caszo', massCelebrated: '13-03-2023' },
    { deathDate: '24-03-2023', name: 'Fr. Aloysius Kuzhuppallil', massCelebrated: '26-03-2023' },
    { deathDate: '24-03-2023', name: 'Fr. Cyriac Velikkettel', massCelebrated: '26-03-2023' },
    { deathDate: '29-03-2023', name: 'Bro. George Ettackakunnel', massCelebrated: '31-03-2023' },
    { deathDate: '15-04-2023', name: 'Fr. Abba M\'toudjiel', massCelebrated: '17-04-2023' },
    { deathDate: '30-04-2023', name: 'Fr. Jerry Misquith', massCelebrated: '02-05-2023' },
    { deathDate: '06-06-2023', name: 'Fr. Cyriac Nellikunnel', massCelebrated: '08-06-2023' },
    { deathDate: '15-08-2023', name: 'Fr. Joseph Pulickal', massCelebrated: '17-08-2023' },
    { deathDate: '18-08-2023', name: 'Fr. Saji Tharayil', massCelebrated: '20-08-2023' },
    { deathDate: '10-09-2023', name: 'Fr. Francis Xavier Narisetty', massCelebrated: '12-09-2023' },
    { deathDate: '27-10-2023', name: 'Fr. Lucien Gurliat', massCelebrated: '29-10-2023' },
    { deathDate: '10-11-2023', name: 'Fr. Peregrino Da\'silva', massCelebrated: '12-11-2023' },
    { deathDate: '12-01-2024', name: 'Fr. Mariadas Sesetti', massCelebrated: '14-01-2024' },
    { deathDate: '14-02-2024', name: 'Fr. Joseph Charles Pednekar', massCelebrated: '16-02-2024' },
    { deathDate: '02-05-2024', name: 'Fr. Jose Puthiyaparambil', massCelebrated: '04-05-2024' }
];

// Mass Celebrations Log - This will store all celebrated masses
let MASS_CELEBRATIONS = [];

// Current State Tracking
let CURRENT_STATE = {
    activeBatch: null,
    currentDate: new Date(),
    personalMassesThisMonth: 0,
    lastCelebrationDate: null
};

// Helper Functions
function formatDateDDMMYYYY(date) {
    const d = date.getDate().toString().padStart(2, '0');
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const y = date.getFullYear();
    return `${d}-${m}-${y}`;
}

function parseDateDDMMYYYY(dateString) {
    const [day, month, year] = dateString.split('-');
    return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
}

function getEasterDate(year) {
    // Easter calculation algorithm
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;

    return new Date(year, month - 1, day);
}

function getGoodFridayDate(year) {
    const easter = getEasterDate(year);
    const goodFriday = new Date(easter);
    goodFriday.setDate(easter.getDate() - 2); // Good Friday is 2 days before Easter
    return goodFriday;
}

function isGoodFriday(date) {
    const goodFriday = getGoodFridayDate(date.getFullYear());
    return date.getDate() === goodFriday.getDate() && 
           date.getMonth() === goodFriday.getMonth() && 
           date.getFullYear() === goodFriday.getFullYear();
}

function isFixedDate(date) {
    const month = date.getMonth();
    const day = date.getDate();
    
    for (const [key, fixedDate] of Object.entries(FIXED_DATES)) {
        if (fixedDate.month === month && fixedDate.day === day) {
            return { key, ...fixedDate };
        }
    }
    return null;
}

function isPersonalIntentionDate(date) {
    const month = date.getMonth();
    const day = date.getDate();
    
    for (const [key, personalDate] of Object.entries(PERSONAL_INTENTIONS)) {
        if (personalDate.month === month && personalDate.day === day) {
            return { key, ...personalDate };
        }
    }
    return null;
}

function getDeceasedMemberForYear(year) {
    return DECEASED_MEMBERS.filter(member => member.year === year);
}

function getDeceasedMemberByName(name) {
    return DECEASED_MEMBERS.find(member => member.name === name);
}

function getAllDeceasedMembers() {
    return DECEASED_MEMBERS;
}

function getDeceasedMembersCount() {
    const counts = {};
    DECEASED_MEMBERS.forEach(member => {
        counts[member.year] = (counts[member.year] || 0) + 1;
    });
    return counts;
}

// Function to check if a deceased member mass is due for a specific date
function getDeceasedMemberMassForDate(date) {
    const year = date.getFullYear();
    const deceasedThisYear = getDeceasedMemberForYear(year);

    // Simple scheduling: spread deceased member masses throughout the year
    // avoiding fixed dates and personal mass dates
    if (deceasedThisYear.length === 0) return null;

    // Check if any deceased member mass is already celebrated for this date
    const existingMass = MASS_CELEBRATIONS.find(mass => {
        const massDate = new Date(mass.date);
        return mass.type === 'deceased' &&
               massDate.toDateString() === date.toDateString();
    });

    if (existingMass) return null;

    // Find uncelebrated deceased member masses for this year
    const uncelebratedMembers = deceasedThisYear.filter(member => {
        const celebratedMass = MASS_CELEBRATIONS.find(mass =>
            mass.type === 'deceased' &&
            mass.intention.includes(member.name) &&
            new Date(mass.date).getFullYear() === year
        );
        return !celebratedMass;
    });

    if (uncelebratedMembers.length === 0) return null;

    // Return the first uncelebrated member (can be enhanced with better scheduling logic)
    const member = uncelebratedMembers[0];
    return {
        type: 'deceased',
        member: member,
        intention: `${member.name} - Memorial Mass`,
        date: date
    };
}

function getActiveBatch() {
    // Get the earliest uncompleted batch by reception order
    const uncompletedBatches = MASS_RECEIPTS.filter(batch =>
        !batch.isCompleted && batch.remainingMasses > 0
    );

    if (uncompletedBatches.length === 0) return null;

    // Sort by reception order (earliest first)
    uncompletedBatches.sort((a, b) => a.receptionOrder - b.receptionOrder);
    return uncompletedBatches[0];
}

// Enhanced Bulk Mass Management Functions
function getNextBatchByReceptionOrder() {
    return getActiveBatch(); // Same logic for now
}

function activateNextBatch() {
    // This function is for manual batch switching if needed
    const currentActive = getActiveBatch();
    if (currentActive && currentActive.remainingMasses === 0) {
        currentActive.isCompleted = true;
    }

    return getActiveBatch();
}

function getBatchProgress(batchId) {
    const batch = MASS_RECEIPTS.find(b => b.id === batchId);
    if (!batch) return null;

    const celebrated = batch.totalMasses - batch.remainingMasses;
    const percentage = (celebrated / batch.totalMasses) * 100;

    return {
        batch: batch,
        celebrated: celebrated,
        remaining: batch.remainingMasses,
        percentage: percentage.toFixed(1),
        isCompleted: batch.isCompleted,
        isActive: batch === getActiveBatch()
    };
}

function getAllBatchesStatus() {
    return MASS_RECEIPTS.map(batch => {
        const progress = getBatchProgress(batch.id);
        return {
            ...batch,
            progress: progress
        };
    }).sort((a, b) => a.receptionOrder - b.receptionOrder);
}

function getBatchesByYear(year) {
    return MASS_RECEIPTS.filter(batch => batch.year === year)
                       .sort((a, b) => a.sequence - b.sequence);
}

function getCurrentMonthBulkMasses() {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    return MASS_CELEBRATIONS.filter(mass => {
        if (mass.type !== 'bulk') return false;
        const massDate = new Date(mass.date);
        return massDate.getMonth() === currentMonth &&
               massDate.getFullYear() === currentYear;
    });
}

function getBatchCelebrationsByMonth(batchId, year, month) {
    return MASS_CELEBRATIONS.filter(mass => {
        if (mass.type !== 'bulk' || mass.batchId !== batchId) return false;
        const massDate = new Date(mass.date);
        return massDate.getMonth() === month &&
               massDate.getFullYear() === year;
    });
}

function getBatchDisplayName(batch) {
    const year = batch.year;
    const sequence = batch.sequence;
    const source = batch.source;
    const receptionDate = formatDateDDMMYYYY(new Date(batch.date));

    if (sequence > 1) {
        return `${source} ${year} (#${sequence}) - Received ${receptionDate}`;
    } else {
        return `${source} ${year} - Received ${receptionDate}`;
    }
}

function getNextMassToday() {
    const today = new Date();
    
    // Check if it's Good Friday (no mass)
    if (isGoodFriday(today)) {
        return {
            type: 'no_mass',
            reason: 'Good Friday - No Mass',
            date: today
        };
    }
    
    // Check for fixed dates
    const fixedDate = isFixedDate(today);
    if (fixedDate) {
        return {
            type: 'fixed',
            intention: fixedDate.intention,
            date: today,
            serialNumber: null
        };
    }
    
    // Check for personal intentions
    const personalDate = isPersonalIntentionDate(today);
    if (personalDate) {
        return {
            type: 'personal',
            intention: personalDate.intention,
            date: today,
            serialNumber: null
        };
    }
    
    // Check for deceased member masses (one per year)
    const deceasedMemberMass = getDeceasedMemberMassForDate(today);
    if (deceasedMemberMass) {
        return {
            type: 'deceased',
            intention: deceasedMemberMass.intention,
            member: deceasedMemberMass.member,
            date: today,
            serialNumber: null
        };
    }
    
    // Default to bulk mass
    const activeBatch = getActiveBatch();
    if (activeBatch) {
        return {
            type: 'bulk',
            source: activeBatch.source,
            intention: `Intentions of the ${activeBatch.source}`,
            serialNumber: activeBatch.currentSerial,
            batchId: activeBatch.id,
            date: today
        };
    }
    
    return {
        type: 'none',
        reason: 'No masses scheduled for today',
        date: today
    };
}

// Initialize pre-celebrated deceased masses
function initializePreCelebratedMasses() {
    console.log('Initializing pre-celebrated deceased masses...');
    let addedCount = 0;

    PRE_CELEBRATED_DECEASED_MASSES.forEach(preMass => {
        const massDate = parseDateDDMMYYYY(preMass.massCelebrated);
        const member = DECEASED_MEMBERS.find(m => m.name === preMass.name);

        if (member) {
            // Check if this exact mass already exists
            const exists = MASS_CELEBRATIONS.find(m =>
                m.type === 'deceased' &&
                m.member &&
                m.member.name === member.name
            );

            if (!exists) {
                const celebration = {
                    id: `deceased_${member.sno}_${preMass.massCelebrated.replace(/-/g, '')}`,
                    date: massDate.toISOString().split('T')[0],
                    type: 'deceased',
                    intention: `${member.name} - Memorial Mass`,
                    serialNumber: null,
                    batchId: null,
                    source: null,
                    remarks: `Memorial Mass celebrated on ${preMass.massCelebrated} (Death: ${preMass.deathDate})`,
                    celebratedAt: massDate,
                    member: member
                };

                MASS_CELEBRATIONS.push(celebration);
                addedCount++;
            }
        } else {
            console.warn(`Deceased member not found: ${preMass.name}`);
        }
    });

    console.log(`Added ${addedCount} pre-celebrated deceased masses`);
}

// Count personal intentions for a specific month
function getPersonalIntentionsForMonth(month) {
    return Object.values(PERSONAL_INTENTIONS).filter(p => p.month === month);
}

// Generate personal masses based on defined intentions
function generatePersonalMasses() {
    const currentYear = new Date().getFullYear();

    // Add all defined personal intentions for the current year
    Object.values(PERSONAL_INTENTIONS).forEach(intention => {
        const intentionDate = new Date(currentYear, intention.month, intention.day);

        // Check if this personal mass is already celebrated
        const existingMass = MASS_CELEBRATIONS.find(mass => {
            const massDate = new Date(mass.date);
            return mass.type === 'personal' &&
                   massDate.getFullYear() === currentYear &&
                   massDate.getMonth() === intention.month &&
                   massDate.getDate() === intention.day;
        });

        if (!existingMass) {
            const celebration = {
                id: `personal_${intention.month}_${intention.day}_${currentYear}`,
                date: intentionDate.toISOString().split('T')[0],
                type: 'personal',
                intention: intention.intention,
                serialNumber: null,
                batchId: null,
                source: null,
                remarks: `${intention.category} - celebrated annually`,
                celebratedAt: intentionDate,
                category: intention.category
            };

            MASS_CELEBRATIONS.push(celebration);
        }
    });
}

// Check if minimum 3 personal masses per month requirement is met
function ensureMinimumPersonalMasses() {
    const currentYear = new Date().getFullYear();
    const personalMassesPerMonth = 3;

    for (let month = 0; month < 12; month++) {
        const existingPersonalMasses = MASS_CELEBRATIONS.filter(mass => {
            const massDate = new Date(mass.date);
            return mass.type === 'personal' &&
                   massDate.getMonth() === month &&
                   massDate.getFullYear() === currentYear;
        });

        const totalExisting = existingPersonalMasses.length;
        const needed = Math.max(0, personalMassesPerMonth - totalExisting);

        if (needed > 0) {
            // Generate additional random personal masses to meet minimum requirement
            for (let i = 0; i < needed; i++) {
                let attempts = 0;
                let randomDate;

                do {
                    const randomDay = Math.floor(Math.random() * 28) + 1; // Safe day range
                    randomDate = new Date(currentYear, month, randomDay);
                    attempts++;
                } while (attempts < 50 && (
                    isFixedDate(randomDate) ||
                    isGoodFriday(randomDate) ||
                    MASS_CELEBRATIONS.find(m => {
                        const mDate = new Date(m.date);
                        return mDate.toDateString() === randomDate.toDateString();
                    })
                ));

                if (attempts < 50) {
                    const celebration = {
                        id: `personal_additional_${currentYear}_${month}_${i}`,
                        date: randomDate.toISOString().split('T')[0],
                        type: 'personal',
                        intention: `Additional Personal Intention - ${formatDateDDMMYYYY(randomDate)}`,
                        serialNumber: null,
                        batchId: null,
                        source: null,
                        remarks: 'Additional personal mass to meet monthly minimum',
                        celebratedAt: randomDate,
                        category: 'additional'
                    };

                    MASS_CELEBRATIONS.push(celebration);
                }
            }
        }
    }
}

// Initialize data from localStorage if available
function initializeData() {
    const savedCelebrations = localStorage.getItem('massCelebrations');
    const savedState = localStorage.getItem('currentState');
    const savedBatches = localStorage.getItem('massReceipts');
    const isFirstRun = localStorage.getItem('massTrackerInitialized') !== 'true';

    if (savedCelebrations) {
        MASS_CELEBRATIONS = JSON.parse(savedCelebrations);
    }

    if (savedState) {
        CURRENT_STATE = { ...CURRENT_STATE, ...JSON.parse(savedState) };
    }

    if (savedBatches) {
        const savedBatchData = JSON.parse(savedBatches);
        // Update batch states
        MASS_RECEIPTS.forEach(batch => {
            const savedBatch = savedBatchData.find(sb => sb.id === batch.id);
            if (savedBatch) {
                Object.assign(batch, savedBatch);
            }
        });
    }

    // Initialize pre-celebrated masses on first run
    if (isFirstRun) {
        initializePreCelebratedMasses();
        generatePersonalMasses();
        ensureMinimumPersonalMasses();
        localStorage.setItem('massTrackerInitialized', 'true');
        saveData();
    }
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('massCelebrations', JSON.stringify(MASS_CELEBRATIONS));
    localStorage.setItem('currentState', JSON.stringify(CURRENT_STATE));
    localStorage.setItem('massReceipts', JSON.stringify(MASS_RECEIPTS));
}

// Celebrate a mass and update tracking
function celebrateMass(massInfo, remarks = '') {
    const celebration = {
        id: Date.now().toString(),
        date: massInfo.date,
        type: massInfo.type,
        intention: massInfo.intention,
        serialNumber: massInfo.serialNumber,
        batchId: massInfo.batchId,
        source: massInfo.source,
        remarks: remarks,
        celebratedAt: new Date()
    };

    MASS_CELEBRATIONS.push(celebration);

    // Update batch tracking if it's a bulk mass
    if (massInfo.type === 'bulk' && massInfo.batchId) {
        const batch = MASS_RECEIPTS.find(b => b.id === massInfo.batchId);
        if (batch) {
            batch.currentSerial--;
            batch.remainingMasses--;
            if (batch.remainingMasses === 0) {
                batch.isCompleted = true;
            }
        }
    }

    // Update personal mass count for the month
    if (massInfo.type === 'personal') {
        const month = massInfo.date.getMonth();
        const year = massInfo.date.getFullYear();
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();

        if (month === currentMonth && year === currentYear) {
            CURRENT_STATE.personalMassesThisMonth++;
        }
    }

    CURRENT_STATE.lastCelebrationDate = massInfo.date;
    saveData();

    return celebration;
}

// Get personal mass count for a specific month/year
function getPersonalMassCount(month, year) {
    return MASS_CELEBRATIONS.filter(celebration => {
        const celebrationDate = new Date(celebration.date);
        return celebration.type === 'personal' &&
               celebrationDate.getMonth() === month &&
               celebrationDate.getFullYear() === year;
    }).length;
}

// Export functions for use in app.js
window.MassData = {
    MASS_RECEIPTS,
    FIXED_DATES,
    PERSONAL_INTENTIONS,
    DECEASED_MEMBERS,
    GOOD_FRIDAY_DATES,
    MASS_CELEBRATIONS,
    CURRENT_STATE,
    PRE_CELEBRATED_DECEASED_MASSES,
    formatDateDDMMYYYY,
    parseDateDDMMYYYY,
    getEasterDate,
    getGoodFridayDate,
    isGoodFriday,
    isFixedDate,
    isPersonalIntentionDate,
    getDeceasedMemberForYear,
    getDeceasedMemberByName,
    getAllDeceasedMembers,
    getDeceasedMembersCount,
    getDeceasedMemberMassForDate,
    getActiveBatch,
    getNextBatchByReceptionOrder,
    activateNextBatch,
    getBatchProgress,
    getAllBatchesStatus,
    getBatchesByYear,
    getCurrentMonthBulkMasses,
    getBatchCelebrationsByMonth,
    getBatchDisplayName,
    getNextMassToday,
    celebrateMass,
    getPersonalMassCount,
    initializePreCelebratedMasses,
    generatePersonalMasses,
    ensureMinimumPersonalMasses,
    getPersonalIntentionsForMonth,
    initializeData,
    saveData
};
