const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint for lot data (mock data combining SAP + Veeva QMS)
app.get('/api/lots', (req, res) => {
  const lots = [
    {
      id: 'LOT-2024-001',
      product: 'Monoclonal Antibody X',
      location: { lat: 42.3601, lng: -71.0589, city: 'Boston, MA', facility: 'Manufacturing Plant A' },
      source: { sap: 'SAP-BOS-001', veeva: 'VV-QMS-4521' },
      quantity: '50,000 units',
      status: 'Released',
      compliance: {
        lotStatus: true,
        certificateOfAnalysis: true,
        qualityEvents: true,
        batchRecords: true,
        changeControls: true,
        lotRelease: true
      }
    },
    {
      id: 'LOT-2024-002',
      product: 'Vaccine Formulation Y',
      location: { lat: 39.7392, lng: -104.9903, city: 'Denver, CO', facility: 'Distribution Center B' },
      source: { sap: 'SAP-DEN-042', veeva: 'VV-QMS-4522' },
      quantity: '25,000 units',
      status: 'In Transit',
      compliance: {
        lotStatus: true,
        certificateOfAnalysis: true,
        qualityEvents: false,
        batchRecords: true,
        changeControls: true,
        lotRelease: false
      }
    },
    {
      id: 'LOT-2024-003',
      product: 'Cell Therapy Z',
      location: { lat: 34.0522, lng: -118.2437, city: 'Los Angeles, CA', facility: 'Cold Storage Facility C' },
      source: { sap: 'SAP-LAX-018', veeva: 'VV-QMS-4523' },
      quantity: '1,200 units',
      status: 'Quarantine',
      compliance: {
        lotStatus: true,
        certificateOfAnalysis: false,
        qualityEvents: false,
        batchRecords: true,
        changeControls: false,
        lotRelease: false
      }
    },
    {
      id: 'LOT-2024-004',
      product: 'Insulin Analog W',
      location: { lat: 29.7604, lng: -95.3698, city: 'Houston, TX', facility: 'Manufacturing Plant D' },
      source: { sap: 'SAP-HOU-099', veeva: 'VV-QMS-4524' },
      quantity: '100,000 units',
      status: 'Released',
      compliance: {
        lotStatus: true,
        certificateOfAnalysis: true,
        qualityEvents: true,
        batchRecords: true,
        changeControls: true,
        lotRelease: true
      }
    },
    {
      id: 'LOT-2024-005',
      product: 'Enzyme Replacement V',
      location: { lat: 41.8781, lng: -87.6298, city: 'Chicago, IL', facility: 'Quality Control Lab E' },
      source: { sap: 'SAP-CHI-055', veeva: 'VV-QMS-4525' },
      quantity: '8,500 units',
      status: 'Under Review',
      compliance: {
        lotStatus: true,
        certificateOfAnalysis: true,
        qualityEvents: true,
        batchRecords: false,
        changeControls: true,
        lotRelease: false
      }
    },
    {
      id: 'LOT-2024-006',
      product: 'Biologic Infusion U',
      location: { lat: 47.6062, lng: -122.3321, city: 'Seattle, WA', facility: 'Research Facility F' },
      source: { sap: 'SAP-SEA-012', veeva: 'VV-QMS-4526' },
      quantity: '3,200 units',
      status: 'Released',
      compliance: {
        lotStatus: true,
        certificateOfAnalysis: true,
        qualityEvents: true,
        batchRecords: true,
        changeControls: true,
        lotRelease: true
      }
    },
    {
      id: 'LOT-2024-007',
      product: 'Gene Therapy T',
      location: { lat: 25.7617, lng: -80.1918, city: 'Miami, FL', facility: 'Distribution Hub G' },
      source: { sap: 'SAP-MIA-077', veeva: 'VV-QMS-4527' },
      quantity: '500 units',
      status: 'Pending Release',
      compliance: {
        lotStatus: true,
        certificateOfAnalysis: true,
        qualityEvents: true,
        batchRecords: true,
        changeControls: false,
        lotRelease: false
      }
    }
  ];
  
  res.json(lots);
});

// Serve index.html for root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🧬 Lot Compliance Tracker running at http://localhost:${PORT}`);
});

