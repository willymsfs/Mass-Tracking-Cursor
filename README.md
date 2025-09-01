# Mass Intention Tracking System

A comprehensive digital solution for Catholic priests to manage Mass intentions with complete accuracy, preventing loss, duplication, or confusion of any Mass obligation.

## Features

### 🎯 Core Functionality
- **Digital Mass Diary**: Replace paper-based tracking with a robust digital system
- **Serial Number Management**: Automatic descending countdown (300→299→298...→1) for bulk intentions
- **Priority-Based Scheduling**: Fixed dates take precedence over personal and bulk masses
- **Audit Trail**: Complete immutable log of all Mass celebrations

### 📅 Mass Types Supported
1. **Fixed Date Masses** (Highest Priority)
   - SFS Feast Day (January 24)
   - Congregation Intentions (September 15 & 30)
   - Thanksgiving Mass (December 31)
   - Good Friday (No Mass - automatically calculated)

2. **Personal Masses** (3 per month)
   - Birthday and anniversary masses
   - Flexible scheduling within each month
   - Automatic monthly quota tracking

3. **Bulk Intentions**
   - Province masses (typically 300 per batch)
   - Generalate masses (typically 100 per batch)
   - Separate serial tracking for each batch
   - Pause/resume functionality for interruptions

4. **Deceased Member Masses**
   - One mass per deceased member annually
   - Automatic scheduling based on death anniversary

### 🖥️ User Interface
- **Dashboard**: Today's mass, progress tracking, quick actions
- **Calendar View**: Monthly overview with color-coded mass types
- **Mass Records**: Searchable table of all celebrated masses
- **Reports**: Annual summaries and deceased member reports
- **Settings**: Priest information and data management

## Installation & Setup

### Requirements
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Windows 11 (as requested)
- No internet connection required after initial setup

### Quick Start
1. Download all files to a folder on your computer
2. Double-click `index.html` to open in your browser
3. Bookmark the page for easy access
4. Start using immediately - no installation required!

### Files Included
- `index.html` - Main application interface
- `styles.css` - Visual styling and layout
- `app.js` - Application logic and functionality
- `data.js` - Mass receipts data and business rules
- `README.md` - This documentation

## Usage Guide

### Getting Started
1. **Set Your Name**: Go to Settings tab and enter your priest name
2. **Review Dashboard**: Check today's mass obligation and monthly progress
3. **Celebrate Mass**: Click "Mark as Celebrated" for today's mass
4. **View Calendar**: Switch to Calendar tab to see upcoming masses

### Daily Workflow
1. Open the application each morning
2. Check the Dashboard for today's mass obligation
3. Celebrate the mass as indicated
4. Mark the mass as celebrated with any remarks
5. Review upcoming masses in the calendar

### Mass Priority System
The system automatically determines today's mass based on this priority:

1. **Good Friday** → No Mass
2. **Fixed Dates** → SFS Feast, Congregation Intentions, Thanksgiving
3. **Personal Masses** → Birthdays, anniversaries (3 per month)
4. **Deceased Members** → Annual memorial masses
5. **Bulk Intentions** → Province or Generalate masses in serial order

### Bulk Mass Management
- Each batch maintains separate serial numbers
- Province: 300 → 299 → 298 → ... → 1
- Generalate: 100 → 99 → 98 → ... → 1
- Fixed dates and personal masses pause bulk sequences
- Bulk masses resume from the last serial number

### Data Management
- **Automatic Backup**: Data saved to browser's local storage
- **Manual Backup**: Export data as JSON file (Settings → Backup Data)
- **Restore**: Import previously exported data (Settings → Restore Data)
- **Print Reports**: Use browser's print function on report pages

## Mass Receipts Included

The system comes pre-configured with your mass receipts:

| Date | Source | Masses | Status |
|------|--------|--------|--------|
| 2018-01-03 | Province | 300 | Ready |
| 2019-02-12 | Province | 300 | Ready |
| 2020-12-22 | Province | 300 | Ready |
| 2022-01-26 | Province | 300 | Ready |
| 2022-06-05 | Generalate | 100 | Ready |
| 2023-08-23 | Province | 300 | Ready |
| 2024-06-29 | Province | 300 | Ready |
| 2025-07-13 | Province | 300 | Ready |

## Personal Mass Intentions

Pre-configured personal masses for each year:

| Month | Date | Intention |
|-------|------|-----------|
| January | 18 | Gladwin's Birthday Mass |
| February | 16 | Dominic's Birthday Mass |
| March | 2 | Paritosh Birthday Mass |
| May | 4 | Sophie Birthday Mass |
| September | 7 | Daddy's Birthday Mass |
| September | 17 | Theodore's Birthday Mass |
| September | 23 | Regina's Birthday Mass |
| November | 12 | Anaya's Birthday Mass |
| November | 20 | Carmel's Birthday Mass |
| December | 18 | Mummy's Death Anniversary Mass |

## Reports Available

### Annual Summary Report
- Total masses by type
- Personal mass completion by month
- Fixed date mass tracking
- Bulk mass progress

### Deceased Members Report
- List of deceased members for current year
- Mass celebration status for each member
- Pending memorial masses

## Canonical Compliance

This system ensures compliance with:
- **Canon 955-958**: Mass intention obligations
- **Secundum Probatum Decree**: Mass intention discipline
- **General Directory No. 98**: Suffrages for departed confreres
- **Constitutions 118**: Memory of deceased confreres

## Technical Notes

### Browser Compatibility
- Chrome 80+ ✅
- Firefox 75+ ✅
- Safari 13+ ✅
- Edge 80+ ✅

### Data Storage
- Uses browser's localStorage for data persistence
- No external servers or internet required
- Data remains private on your computer
- Regular backups recommended

### Offline Usage
- Fully functional without internet connection
- All calculations performed locally
- No data transmitted externally

## Support & Maintenance

### Backup Recommendations
1. Export data monthly (Settings → Backup Data)
2. Store backup files in multiple locations
3. Test restore process periodically

### Troubleshooting
- **Data Lost**: Restore from most recent backup file
- **Calendar Issues**: Refresh browser page
- **Performance**: Clear browser cache if slow

### Updates
- Save backup before any browser updates
- Test functionality after browser updates
- Keep backup files when upgrading system

## License & Usage

This Mass Intention Tracking System is designed specifically for Catholic priests managing Mass obligations. Use in accordance with Canon Law and diocesan regulations.

---

**For technical support or questions about usage, please refer to this documentation or consult with your IT support.**
