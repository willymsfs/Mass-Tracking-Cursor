// Sample Data Population Script for Mass Tracking System
// This script helps populate the system with sample mass celebrations
// Run this in the browser console to add sample data

function populateSampleData() {
    console.log('Populating sample mass data...');
    
    // Clear existing celebrations for demo
    MassData.MASS_CELEBRATIONS = [];
    
    // Sample mass celebrations for 2024
    const sampleMasses = [
        // January 2024
        {
            date: '2024-01-18',
            type: 'personal',
            intention: "My Ordination Anniversary Mass",
            remarks: 'Ordination Anniversary - celebrated annually'
        },
        {
            date: '2024-01-18',
            type: 'personal',
            intention: "Gladwin's Birthday Mass",
            remarks: 'Birthday Mass - celebrated annually'
        },
        {
            date: '2024-01-24',
            type: 'fixed',
            intention: 'SFS Feast Day',
            remarks: 'SFS Feast Day Mass'
        },
        
        // February 2024
        {
            date: '2024-02-16',
            type: 'personal',
            intention: "Dominic's Birthday Mass",
            remarks: 'Birthday Mass - celebrated annually'
        },
        {
            date: '2024-02-24',
            type: 'personal',
            intention: "Savio Vaz's Birthday Mass",
            remarks: 'Birthday Mass - celebrated annually'
        },
        
        // March 2024
        {
            date: '2024-03-02',
            type: 'personal',
            intention: "Paritosh's Birthday Mass",
            remarks: 'Birthday Mass - celebrated annually'
        },
        {
            date: '2024-03-16',
            type: 'personal',
            intention: "Shlok's Birthday Mass",
            remarks: 'Birthday Mass - celebrated annually'
        },
        {
            date: '2024-03-27',
            type: 'personal',
            intention: "Shrawiya's Birthday Mass",
            remarks: 'Birthday Mass - celebrated annually'
        },
        {
            date: '2024-03-29',
            type: 'no_mass',
            intention: 'Good Friday - No Mass',
            remarks: 'Good Friday'
        },
        
        // April 2024
        {
            date: '2024-04-10',
            type: 'personal',
            intention: 'Easter Season Personal Intention',
            remarks: 'Personal Mass'
        },
        
        // May 2024
        {
            date: '2024-05-04',
            type: 'personal',
            intention: "Sophie Birthday Mass",
            remarks: 'Birthday Mass'
        },
        {
            date: '2024-05-20',
            type: 'personal',
            intention: 'May Personal Intention',
            remarks: 'Personal Mass'
        },
        
        // June 2024 - Start of bulk masses from June 29 receipt
        {
            date: '2024-06-15',
            type: 'personal',
            intention: 'June Personal Intention',
            remarks: 'Personal Mass'
        },
        {
            date: '2024-06-30',
            type: 'bulk',
            source: 'Province',
            intention: 'Intentions of the Province',
            serialNumber: 300,
            batchId: 'batch_2024_01',
            remarks: 'First mass from June 2024 batch'
        },
        
        // July 2024 - Continue bulk masses
        {
            date: '2024-07-01',
            type: 'bulk',
            source: 'Province',
            intention: 'Intentions of the Province',
            serialNumber: 299,
            batchId: 'batch_2024_01',
            remarks: 'Province Mass'
        },
        {
            date: '2024-07-02',
            type: 'bulk',
            source: 'Province',
            intention: 'Intentions of the Province',
            serialNumber: 298,
            batchId: 'batch_2024_01',
            remarks: 'Province Mass'
        },
        {
            date: '2024-07-15',
            type: 'personal',
            intention: 'July Personal Intention',
            remarks: 'Personal Mass'
        },
        
        // August 2024
        {
            date: '2024-08-18',
            type: 'personal',
            intention: "Abigail and Aliza's Birthday Mass",
            remarks: 'Birthday Mass - celebrated annually'
        },
        {
            date: '2024-08-27',
            type: 'personal',
            intention: "Dada's Death Anniversary Mass",
            remarks: 'Death Anniversary - celebrated annually'
        },
        {
            date: '2024-08-23',
            type: 'deceased',
            intention: 'Fr. Mariadas Sesetti - Memorial Mass',
            remarks: 'Deceased Member Mass - 2024'
        },
        
        // September 2024
        {
            date: '2024-09-07',
            type: 'personal',
            intention: "Daddy's Birthday Mass",
            remarks: 'Birthday Mass'
        },
        {
            date: '2024-09-15',
            type: 'fixed',
            intention: 'Intentions of the Congregation',
            remarks: 'Congregation Feast'
        },
        {
            date: '2024-09-17',
            type: 'personal',
            intention: "Theodore's Birthday Mass",
            remarks: 'Birthday Mass'
        },
        {
            date: '2024-09-23',
            type: 'personal',
            intention: "Regina's Birthday Mass",
            remarks: 'Birthday Mass'
        },
        {
            date: '2024-09-30',
            type: 'fixed',
            intention: 'Intentions of the Congregation',
            remarks: 'Congregation Feast'
        },
        
        // October 2024
        {
            date: '2024-10-15',
            type: 'personal',
            intention: 'October Personal Intention',
            remarks: 'Personal Mass'
        },
        {
            date: '2024-10-20',
            type: 'deceased',
            intention: 'Fr. Joseph Charles Pednekar - Memorial Mass',
            remarks: 'Deceased Member Mass - 2024'
        },
        
        // November 2024
        {
            date: '2024-11-12',
            type: 'personal',
            intention: "Anaya's Birthday Mass",
            remarks: 'Birthday Mass'
        },
        {
            date: '2024-11-20',
            type: 'personal',
            intention: "Carmel's Birthday Mass",
            remarks: 'Birthday Mass'
        },
        {
            date: '2024-11-25',
            type: 'personal',
            intention: 'Thanksgiving Personal Intention',
            remarks: 'Personal Mass'
        },
        
        // December 2024
        {
            date: '2024-12-18',
            type: 'personal',
            intention: "Mummy's Death Anniversary Mass",
            remarks: 'Death Anniversary Mass'
        },
        {
            date: '2024-12-25',
            type: 'personal',
            intention: 'Christmas Personal Intention',
            remarks: 'Christmas Mass'
        },
        {
            date: '2024-12-31',
            type: 'fixed',
            intention: 'Thanksgiving Mass for the year ending to God',
            remarks: 'Year End Thanksgiving'
        }
    ];
    
    // Add sample masses to the system
    sampleMasses.forEach(massData => {
        const celebration = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            date: massData.date,
            type: massData.type,
            intention: massData.intention,
            serialNumber: massData.serialNumber || null,
            batchId: massData.batchId || null,
            source: massData.source || null,
            remarks: massData.remarks || '',
            celebratedAt: new Date(massData.date)
        };
        
        MassData.MASS_CELEBRATIONS.push(celebration);
    });
    
    // Update batch tracking for bulk masses
    const batch2024 = MassData.MASS_RECEIPTS.find(b => b.id === 'batch_2024_01');
    if (batch2024) {
        const bulkMasses = sampleMasses.filter(m => m.batchId === 'batch_2024_01');
        batch2024.currentSerial = 300 - bulkMasses.length;
        batch2024.remainingMasses = 300 - bulkMasses.length;
        batch2024.isActive = true;
    }
    
    // Update current state
    MassData.CURRENT_STATE.lastCelebrationDate = '2024-12-31';
    
    // Save data
    MassData.saveData();
    
    console.log(`Added ${sampleMasses.length} sample masses to the system`);
    console.log('Sample data population complete!');
    
    // Refresh the dashboard if it exists
    if (typeof updateDashboard === 'function') {
        updateDashboard();
    }
    
    return sampleMasses.length;
}

// Function to clear all data (use with caution)
function clearAllData() {
    if (confirm('This will delete ALL mass data. Are you sure?')) {
        MassData.MASS_CELEBRATIONS = [];
        
        // Reset all batches
        MassData.MASS_RECEIPTS.forEach(batch => {
            batch.currentSerial = batch.totalMasses;
            batch.remainingMasses = batch.totalMasses;
            batch.isActive = false;
            batch.isCompleted = false;
        });
        
        // Reset current state
        MassData.CURRENT_STATE = {
            activeBatch: null,
            currentDate: new Date(),
            personalMassesThisMonth: 0,
            lastCelebrationDate: null
        };
        
        MassData.saveData();
        console.log('All data cleared!');
        
        if (typeof updateDashboard === 'function') {
            updateDashboard();
        }
    }
}

// Function to add random bulk masses for testing
function addRandomBulkMasses(count = 10) {
    const activeBatch = MassData.getActiveBatch();
    if (!activeBatch) {
        console.log('No active batch found');
        return;
    }
    
    const today = new Date();
    const masses = [];
    
    for (let i = 0; i < count && activeBatch.remainingMasses > 0; i++) {
        const massDate = new Date(today);
        massDate.setDate(today.getDate() - (count - i));
        
        const celebration = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            date: massDate.toISOString().split('T')[0],
            type: 'bulk',
            source: activeBatch.source,
            intention: `Intentions of the ${activeBatch.source}`,
            serialNumber: activeBatch.currentSerial,
            batchId: activeBatch.id,
            remarks: 'Bulk Mass',
            celebratedAt: massDate
        };
        
        MassData.MASS_CELEBRATIONS.push(celebration);
        masses.push(celebration);
        
        activeBatch.currentSerial--;
        activeBatch.remainingMasses--;
    }
    
    MassData.saveData();
    console.log(`Added ${masses.length} random bulk masses`);
    
    if (typeof updateDashboard === 'function') {
        updateDashboard();
    }
    
    return masses.length;
}

// Export functions for console use
window.SampleData = {
    populateSampleData,
    clearAllData,
    addRandomBulkMasses
};

console.log('Sample data functions loaded. Use:');
console.log('- SampleData.populateSampleData() to add sample masses');
console.log('- SampleData.clearAllData() to clear all data');
console.log('- SampleData.addRandomBulkMasses(10) to add random bulk masses');
