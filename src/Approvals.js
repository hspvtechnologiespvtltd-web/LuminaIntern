
import React from "react";
import "./Approvals.css";

const Approvals = () => {
  return (
    <section className="approvals-section" id="approvals">
      <div className="approvals-container">

        {/* Section Heading */}
        <div className="approvals-heading">
          <span className="approvals-tag">
            OUR CREDENTIALS
          </span>

          <h2>
            Approvals & <span>Certifications</span>
          </h2>

          <p>
            Building trust through business registration
            and our commitment to quality standards.
          </p>
        </div>

        <div className="approvals-grid">

          {/* MSME Registration */}
          <div className="approval-card">

            <div className="approval-logo msme-logo">
              <img
                src="/image/msme.jpg"
                alt="MSME Udyam Registration"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>

            <div className="approval-content">

              <span className="approval-status registered">
                <span className="status-dot"></span>
                Registered
              </span>

              <h3>MSME Registered</h3>

              <p>
                LuminaIntern Pvt. Ltd. is registered
                under the MSME Udyam Registration system.
              </p>

              <span className="approval-subtitle">
                Government of India · Udyam Registration
              </span>

              <div className="approval-number">
                Udyam Registration No.:
                <strong> UDYAM-MH-19-0482848</strong>
              </div>

            </div>
          </div>

          {/* ISO 9001:2015 */}
          <div className="approval-card">

            <div className="approval-logo iso-logo">
              <img
                src="/image/iso.jpg"
                alt="MSME Udyam Registration"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>

            <div className="approval-content">

              <span className="approval-status registered">
                <span className="status-dot"></span>
                Registered
              </span>

              <h3>ISO 9001:2015</h3>

              <p>
                LuminaIntern Pvt. Ltd. is registered
                under the ISO 9001:2015 Quality
                Management System standard.
              </p>

              <span className="approval-subtitle">
                Quality Management System
              </span>

              <div className="approval-number">
                ISO Standard:
                <strong> ISO 9001:2015</strong>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Note */}
        <div className="approvals-note">
          <span>✓</span>

          <p>
            We are committed to transparency, quality
            and continuous improvement in our services.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Approvals;
