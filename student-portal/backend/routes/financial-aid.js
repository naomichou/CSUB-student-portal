const express = require('express');
const router  = express.Router();
const { aidPackage } = require('../data/financial-aid');

// GET /api/financial-aid/:id — always returns pending_review status
router.get('/:id', (req, res) => {
  res.json({
    success: true,
    data: {
      studentId:     aidPackage.studentId,
      academicYear:  aidPackage.academicYear,
      semester:      aidPackage.semester,
      awards:        aidPackage.awards,
      status:        aidPackage.status,
      available:     aidPackage.available,
      statusMessage: aidPackage.statusMessage,
      totalCost:     aidPackage.totalCost,
      totalAid:      aidPackage.totalAid,
      netCost:       aidPackage.netCost,
      baseTuition:   aidPackage.baseTuition,
      costPerUnit:   aidPackage.costPerUnit
    },
    message: 'Financial aid record retrieved'
  });
});

module.exports = router;
