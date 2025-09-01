# Mass Intention Tracking System - Installation Guide

## System Requirements

### Minimum Requirements
- **Operating System**: Windows 11 (as requested)
- **Browser**: Any modern web browser (Chrome, Firefox, Safari, Edge)
- **Storage**: 10 MB free space
- **Memory**: 2 GB RAM
- **Internet**: Not required after initial setup

### Recommended Setup
- **Browser**: Google Chrome (latest version) for best performance
- **Storage**: 50 MB for data and backups
- **Backup Location**: External drive or cloud storage for data backups

## Installation Steps

### Step 1: Download Files
Ensure you have all these files in the same folder:
```
mass-track/
├── index.html                 (Main application)
├── styles.css                 (Visual styling)
├── app.js                     (Application logic)
├── data.js                    (Mass data and rules)
├── populate-sample-data.js    (Sample data for testing)
├── Launch Mass Tracker.bat    (Windows launcher)
├── README.md                  (Technical documentation)
├── USER_GUIDE.md             (User instructions)
└── INSTALLATION_GUIDE.md     (This file)
```

### Step 2: Choose Installation Method

#### Option A: Simple Launch (Recommended)
1. Double-click `Launch Mass Tracker.bat`
2. The application will open in your default browser
3. Bookmark the page for easy access

#### Option B: Direct Browser Launch
1. Double-click `index.html`
2. The application opens in your default browser
3. Bookmark the page for future use

#### Option C: Browser File Menu
1. Open your web browser
2. Go to File → Open File
3. Navigate to and select `index.html`
4. Bookmark the page

### Step 3: Initial Configuration
1. **Set Priest Name**:
   - Click the "Settings" tab
   - Enter your name in the "Priest Information" section
   - Click "Save"

2. **Verify Data**:
   - Check the "Dashboard" tab
   - Confirm today's date is correct
   - Review the mass receipts in your data

3. **Test Functionality**:
   - Navigate between tabs
   - Check the calendar view
   - Review the mass records (initially empty)

## Data Setup Options

### Option 1: Start Fresh (Recommended for New Users)
- The system comes with your mass receipts pre-configured
- Personal mass dates are already set up
- Fixed dates are automatically calculated
- Start celebrating and recording masses immediately

### Option 2: Add Sample Data (For Testing)
1. Open browser developer tools (F12)
2. Go to the "Console" tab
3. Type: `SampleData.populateSampleData()`
4. Press Enter
5. Sample masses for 2024 will be added

### Option 3: Import Existing Data
1. If you have a backup file from another installation:
   - Go to Settings tab
   - Click "Restore Data"
   - Select your backup JSON file
   - Confirm the import

## Verification Steps

### Test Basic Functionality
1. **Dashboard Check**:
   - Today's mass should be displayed
   - Monthly progress should show current status
   - No error messages should appear

2. **Calendar Check**:
   - Navigate to Calendar tab
   - Month should display correctly
   - Fixed dates should be marked (Jan 24, Sep 15, Sep 30, Dec 31)

3. **Mass Recording Test**:
   - Click "Mark as Celebrated" for today's mass
   - Add a test remark
   - Verify the mass appears in Recent Activity

4. **Data Persistence Test**:
   - Close and reopen the browser
   - Navigate back to the application
   - Verify your test mass is still recorded

### Test Advanced Features
1. **Reports**:
   - Go to Reports tab
   - Generate an Annual Report
   - Verify data displays correctly

2. **Backup/Restore**:
   - Go to Settings tab
   - Click "Backup Data"
   - Verify a JSON file downloads

3. **Filtering**:
   - Go to Mass Records tab
   - Test year and month filters
   - Try the search functionality

## Troubleshooting Installation

### Common Issues

**Issue**: Application won't open
- **Solution**: Try a different browser
- **Check**: Ensure all files are in the same folder
- **Alternative**: Right-click index.html → Open with → Choose browser

**Issue**: Blank page or errors
- **Solution**: Check browser console for errors (F12)
- **Check**: Ensure JavaScript is enabled in browser
- **Try**: Refresh the page (Ctrl+F5)

**Issue**: Data not saving
- **Solution**: Check if browser allows local storage
- **Check**: Ensure you're not in private/incognito mode
- **Try**: Different browser or allow local storage

**Issue**: Dates showing incorrectly
- **Solution**: Check computer's date and time settings
- **Verify**: Time zone is set correctly
- **Refresh**: Reload the application

### Browser-Specific Notes

**Google Chrome**:
- Best performance and compatibility
- Excellent local storage support
- Good printing capabilities

**Mozilla Firefox**:
- Good compatibility
- May require permission for local file access
- Excellent privacy features

**Microsoft Edge**:
- Good Windows 11 integration
- Reliable local storage
- Good printing support

**Safari** (if available):
- Good performance on Apple devices
- May have stricter security settings
- Test local storage functionality

## Security Considerations

### Data Privacy
- All data stored locally on your computer
- No information sent to external servers
- No internet connection required for operation
- Data remains completely private

### Backup Security
- Backup files contain all your mass data
- Store backup files securely
- Consider encrypting sensitive backup files
- Keep multiple backup copies in different locations

### Browser Security
- Use updated browser for security patches
- Avoid using on shared computers
- Consider using dedicated browser profile
- Regular security updates recommended

## Performance Optimization

### Browser Settings
1. **Enable JavaScript**: Required for application functionality
2. **Allow Local Storage**: Required for data persistence
3. **Disable Ad Blockers**: May interfere with local file access
4. **Clear Cache**: If application becomes slow

### System Optimization
1. **Close Unnecessary Tabs**: Improves browser performance
2. **Regular Restarts**: Refresh browser memory
3. **Update Browser**: Latest versions perform better
4. **Sufficient RAM**: Ensure adequate system memory

## Maintenance

### Regular Tasks
1. **Weekly**: Check application functionality
2. **Monthly**: Export backup data
3. **Quarterly**: Verify all features working
4. **Annually**: Review and update documentation

### Data Management
1. **Backup Schedule**: Monthly exports recommended
2. **Storage Cleanup**: Remove old backup files periodically
3. **Verification**: Test restore process occasionally
4. **Documentation**: Keep installation notes updated

## Getting Support

### Self-Help Resources
1. **USER_GUIDE.md**: Comprehensive usage instructions
2. **README.md**: Technical details and features
3. **Browser Console**: Check for error messages (F12)
4. **Sample Data**: Use for testing and learning

### When to Seek Help
- Application won't start after following all steps
- Data loss that can't be recovered from backups
- Browser compatibility issues
- System-specific problems

### Information to Provide
When seeking technical support, include:
- Operating system version (Windows 11)
- Browser name and version
- Error messages (if any)
- Steps that led to the problem
- Whether sample data works correctly

---

**Congratulations!** You now have a fully functional Mass Intention Tracking System that will help you maintain perfect canonical compliance with all your Mass obligations.
