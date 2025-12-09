# Lot Compliance Tracker

A biopharma lot tracking and compliance monitoring application that merges **SAP** and **Veeva QMS** data to provide a holistic view of lot locations and documentation compliance.

## Overview

This application enables pharmaceutical companies to:

- **Track Lot Locations**: Visualize where biopharma lots are located across the United States on an interactive map
- **Monitor Documentation Compliance**: View real-time compliance status for each lot against quality standards
- **Integrate Data Sources**: Merge data from SAP (inventory/logistics) and Veeva QMS (quality documentation)

## Compliance Documents Tracked

For each lot, the system tracks the following required documentation:

| Document Type | Description |
|---------------|-------------|
| ✅ Lot Status | Current status and disposition of the lot |
| ✅ Certificate of Analysis (CoA) | Analytical testing results and specifications |
| ✅ Associated Quality Events | Deviations, CAPAs, and other quality events |
| ✅ Batch Manufacturing Records | Production documentation and batch records |
| ✅ Change Controls | Approved changes affecting the lot |
| ✅ Lot Release | Final release documentation and approvals |

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript
- **Backend**: Node.js with Express
- **Mapping**: Leaflet.js for interactive US map visualization
- **Data Sources**: SAP API, Veeva QMS API (mock data for demo)

## Getting Started

```bash
# Install dependencies
npm install

# Start the server
npm start

# Open in browser
http://localhost:3000
```

## License

MIT

