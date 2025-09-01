# Mass Intention Tracking System - User Guide

## Quick Start Guide

### 1. First Time Setup
1. **Launch the Application**
   - Double-click `Launch Mass Tracker.bat` OR
   - Double-click `index.html` to open in your browser
   - Bookmark the page for easy future access

2. **Enter Your Information**
   - Go to the **Settings** tab
   - Enter your priest name and click "Save"

3. **Understand the Dashboard**
   - **Today's Mass**: Shows what mass you should celebrate today
   - **Monthly Progress**: Tracks your 3 personal masses per month
   - **Bulk Progress**: Shows progress on Province/Generalate mass batches
   - **Recent Activity**: Lists your recently celebrated masses

### 2. Daily Workflow

#### Morning Routine
1. Open the Mass Tracking System
2. Check the **Dashboard** for today's mass obligation
3. Note the type of mass and any special intentions

#### Celebrating Mass
1. After celebrating mass, click **"Mark as Celebrated"**
2. Add any remarks if needed (optional)
3. The system automatically updates your progress

#### Evening Review
1. Check the **Calendar** tab to see upcoming masses
2. Review **Recent Activity** to confirm today's mass was recorded

## Understanding Mass Types

### 1. Fixed Date Masses (Highest Priority)
These masses **cannot be moved** and take priority over all others:

| Date | Mass | Notes |
|------|------|-------|
| January 24 | SFS Feast Day | Congregation feast |
| September 15 | Congregation Intentions | Fixed feast |
| September 30 | Congregation Intentions | Fixed feast |
| December 31 | Thanksgiving Mass | Year-end thanksgiving |
| Good Friday | **NO MASS** | Automatically calculated |

### 2. Personal Masses (3 per month)
You must celebrate **exactly 3 personal masses each month**:

**Pre-configured Personal Masses:**
- January 18: Gladwin's Birthday Mass
- February 16: Dominic's Birthday Mass
- March 2: Paritosh Birthday Mass
- May 4: Sophie Birthday Mass
- September 7: Daddy's Birthday Mass
- September 17: Theodore's Birthday Mass
- September 23: Regina's Birthday Mass
- November 12: Anaya's Birthday Mass
- November 20: Carmel's Birthday Mass
- December 18: Mummy's Death Anniversary Mass

**Important Rules:**
- If a month has fewer than 3 pre-configured masses, you can add personal intentions on any dates
- Personal masses can be flexible within the month
- Unused personal masses don't carry over to the next month

### 3. Bulk Masses (Fill remaining days)
These are large batches of masses from Province or Generalate:

**Your Mass Receipts:**
- 2018-01-03: 300 Province masses
- 2019-02-12: 300 Province masses  
- 2020-12-22: 300 Province masses
- 2022-01-26: 300 Province masses
- 2022-06-05: 100 Generalate masses
- 2023-08-23: 300 Province masses
- 2024-06-29: 300 Province masses
- 2025-07-13: 300 Province masses

**Serial Number System:**
- Each batch counts down: 300 → 299 → 298 → ... → 1
- Province and Generalate batches are tracked separately
- When fixed dates or personal masses interrupt, bulk masses pause and resume the next available day

### 4. Deceased Member Masses
One mass per year for each deceased member of the congregation.

## Using the Interface

### Dashboard Tab
- **Today's Mass**: Shows your current obligation
- **Monthly Progress**: Visual progress bars for personal and fixed masses
- **Bulk Progress**: Shows completion status of active mass batches
- **Quick Actions**: Shortcuts for common tasks
- **Recent Activity**: Last 5 masses celebrated
- **Alerts**: Important reminders and upcoming deadlines

### Calendar Tab
- **Monthly View**: See all masses for the month
- **Color Coding**: 
  - 🔴 Red: Fixed date masses
  - 🟠 Orange: Personal masses
  - 🔵 Blue: Bulk masses
  - 🟣 Purple: Deceased member masses
  - ⚫ Gray: Good Friday (no mass)
- **Navigation**: Use arrows to move between months

### Mass Records Tab
- **Complete History**: All celebrated masses
- **Filters**: Filter by year, month, or search terms
- **Export**: Print or save records
- **Edit**: Modify mass details if needed

### Reports Tab
- **Annual Summary**: Complete year overview
- **Deceased Members Report**: Memorial mass tracking
- **Print-Friendly**: Use browser print function

### Settings Tab
- **Priest Information**: Update your name
- **Data Backup**: Export your data as JSON file
- **Data Restore**: Import previously saved data

## Advanced Features

### Data Management
1. **Automatic Backup**: Data is automatically saved to your browser
2. **Manual Backup**: 
   - Go to Settings → Backup Data
   - Save the JSON file to multiple locations
   - Recommended: Monthly backups
3. **Data Restore**:
   - Go to Settings → Restore Data
   - Select your backup JSON file
   - Confirm the restore operation

### Bulk Mass Management
- **Pause/Resume**: Fixed dates and personal masses automatically pause bulk sequences
- **Multiple Batches**: System tracks multiple Province and Generalate batches simultaneously
- **Progress Tracking**: Visual indicators show completion percentage
- **Year Overflow**: Incomplete batches continue into the next year

### Personal Mass Scheduling
- **Monthly Quota**: System enforces 3 personal masses per month
- **Flexible Dates**: Personal masses can be on any available date within the month
- **Birthday/Anniversary Priority**: Pre-configured family dates are automatically scheduled
- **Additional Intentions**: Add extra personal masses as needed

## Troubleshooting

### Common Issues

**Problem**: "No mass scheduled for today"
- **Solution**: Check if all bulk batches are completed or not yet started

**Problem**: Personal mass count seems wrong
- **Solution**: Check the Mass Records tab to verify which masses were marked as "personal"

**Problem**: Data disappeared
- **Solution**: Restore from your most recent backup file

**Problem**: Calendar not showing masses
- **Solution**: Refresh the browser page or switch tabs

### Data Recovery
1. **Browser Issues**: If browser data is lost, restore from backup file
2. **Accidental Deletion**: Use backup file to restore previous state
3. **System Upgrade**: Always backup before updating browser or computer

### Performance Tips
1. **Regular Backups**: Export data monthly
2. **Browser Maintenance**: Clear cache if system becomes slow
3. **Multiple Copies**: Keep backup files in different locations

## Best Practices

### Daily Use
1. Check dashboard every morning
2. Celebrate and record masses promptly
3. Add remarks for special intentions
4. Review upcoming masses weekly

### Monthly Review
1. Verify 3 personal masses completed
2. Check fixed date mass compliance
3. Review bulk mass progress
4. Export monthly backup

### Annual Review
1. Generate annual summary report
2. Verify deceased member masses
3. Check bulk mass completion
4. Plan for next year's obligations

## Canonical Compliance

This system ensures compliance with:
- **Canon 955-958**: Mass intention obligations and stipend management
- **Secundum Probatum Decree**: Revised norms for Mass intentions (2025)
- **General Directory No. 98**: Suffrages for departed confreres
- **Constitutions 118**: Memory of deceased confreres

### Record Keeping Requirements
- Complete log of all Mass celebrations
- Serial number tracking for bulk intentions
- Date and intention for each Mass
- Immutable audit trail
- Annual reporting capability

## Support

### Getting Help
1. **Read this guide** for common questions
2. **Check the README.md** for technical details
3. **Use the sample data** (populate-sample-data.js) for testing
4. **Contact IT support** for technical issues

### Reporting Issues
When reporting problems, include:
- What you were trying to do
- What happened instead
- Your browser and version
- Any error messages
- Steps to reproduce the issue

---

**Remember**: This system is designed to ensure no Mass intention is ever lost or forgotten. Regular use and proper backup procedures will keep your Mass obligations perfectly organized and canonically compliant.
