# 📊 Excel Export/Import - Quick Reference

## 🚀 Quick Start

### Export Data
```
1. Click "📥 Export Excel" button
2. File downloads automatically
3. Open in Excel/Google Sheets
```

### Import Data
```
1. Click "📤 Upload Excel" button
2. Select your .xlsx/.xls file
3. Confirm import
4. Data appears in dashboard
```

---

## 📋 Required Excel Columns

| Column | Required | Example |
|--------|----------|---------|
| ID | Auto-generated | `1766412345678` |
| Registration Date | Yes | `22 Dec 2025` |
| Full Name | Yes | `John Doe` |
| College Email | Yes | `john@university.edu` |
| Personal Email | Yes | `john@gmail.com` |
| Contact Number | Yes | `9876543210` |
| WhatsApp Number | Yes | `9876543210` |
| College Name | Yes | `Test University` |
| Qualification | Yes | `Undergraduate` |
| Branch | Yes | `Computer Science` |
| Academic Status | Yes | `Final Year` |
| Domains | Yes | `Full Stack, AI/ML` |
| Preferred Language | Yes | `English` |
| Start Month | Yes | `January` |
| Class Representative | No | `Jane Smith` |
| Referral | No | `Friend` |
| Career Goal | No | `Software Engineer` |

---

## ✅ Valid Values

### Qualification
- `Undergraduate`
- `Postgraduate`
- `Diploma`

### Academic Status
- `First Year`
- `Second Year`
- `Third Year`
- `Final Year`
- `Pursuing`
- `Completed`

### Domains (comma-separated)
- `Full Stack Development`
- `AI/ML`
- `Data Science`
- `Cyber Security`
- `Cloud Computing`
- `Mobile Development`
- `DevOps`
- `Blockchain`

### Language
- `English`
- `Hindi`
- `Telugu`
- `Tamil`
- `Kannada`

### Start Month
- `January` through `December`

---

## 🎯 Common Tasks

### Backup All Data
```
1. Click "Export Excel"
2. Save file with date: backup_2025-12-22.xlsx
3. Store in safe location
```

### Add Bulk Registrations
```
1. Export current data (for template)
2. Add new rows in Excel
3. Click "Upload Excel"
4. Select modified file
5. Confirm import
```

### Transfer Data Between Browsers
```
1. Export from Browser A
2. Copy .xlsx file
3. Open dashboard in Browser B
4. Import the file
```

### Clean Up Duplicates
```
1. Export to Excel
2. Use Excel's "Remove Duplicates" feature
3. Clear localStorage in dashboard
4. Import cleaned data
```

---

## ⚠️ Important Notes

- ✅ Import **ADDS** data (doesn't replace)
- ✅ Export includes **ALL** registrations
- ✅ Files are processed **locally** (no server upload)
- ✅ Domains must be **comma-separated**
- ⚠️ Column names must **exactly match**
- ⚠️ Backup before bulk imports

---

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| "No data to export" | Add registrations first |
| "File is empty" | Add data rows to Excel |
| "Error importing" | Check column names match exactly |
| Export not working | Refresh page, try again |
| Domains not showing | Use comma-separated format |

---

## 📞 Quick Help

**File Format**: `.xlsx` or `.xls`  
**Max Recommended**: 10,000 rows  
**Storage**: Browser localStorage  
**Library**: SheetJS v0.20.1  

---

**For detailed documentation, see: `EXCEL-EXPORT-IMPORT-GUIDE.md`**
