# FutureMed Improvement Notes

This scratch build recreates the live FutureMed prototype and adds the first round of practical improvements.

## Added in this version

- Rebuilt the app as plain HTML, CSS, and JavaScript so it can be reviewed without installing a framework.
- Added a responsive desktop sidebar and compact mobile navigation.
- Added localStorage persistence for demo inventory, donation, and disposal changes.
- Replaced hard-coded expiry labels with live calculations based on the current date.
- Added working add-medicine, donation-offer, donation-request, disposal-scheduling, and disposal-completion flows.
- Added donor verification, certificate, storage, location, and manufacturer details to strengthen the medicine workflow.
- Added a built-in Improvement Notes page for tracking feedback.

## Recommended next improvements

- Connect real authentication and role permissions for hospitals, NGOs, distributors, and disposal companies.
- Add a backend database with audit logs for medicine movement, donation approvals, and disposal certificates.
- Add barcode scanning through the device camera and batch lookup validation.
- Add expiry notifications by email, SMS, or dashboard alerts.
- Add certificate upload/download backed by secure file storage.
- Add request approval workflows and pickup scheduling between donor and recipient organizations.
- Add tests for inventory status calculations, request creation, and disposal state changes.
