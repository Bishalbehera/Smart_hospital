const AuditLog = require('../models/AuditLog');

const auditLogger = (action, module) => {
  return async (req, res, next) => {
    // We'll log after the response is finished to ensure the action was successful
    res.on('finish', async () => {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        try {
          await AuditLog.create({
            user: req.user ? req.user._id : null,
            action: action || `${req.method} ${req.originalUrl}`,
            module: module || req.baseUrl.split('/')[2],
            details: JSON.stringify(req.body),
            ipAddress: req.ip
          });
        } catch (error) {
          console.error('Audit Log Error:', error);
        }
      }
    });
    next();
  };
};

module.exports = auditLogger;
