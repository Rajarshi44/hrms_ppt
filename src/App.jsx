import React, { useEffect, useRef, useState } from 'react';
import './App.css';

// Intersection Observer Hook for smooth 'Reveal' without an external library
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return ref;
}

const FadeIn = ({ children, className = "", delay = 0 }) => {
  const ref = useReveal();
  return <div ref={ref} className={`reveal-on-scroll ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

// Data Array Mapping for the 12 Modules from presentation.md
const MODULES = [
  {
    id: "01",
    title: "Enterprise Hierarchy & Global Masters",
    valueProp: "Establishes the DNA layout of the entire organization structure instantly.",
    steps: [
      { title: "Step 1: Parent Company Initialization", items: ["Admin logs in and clicks 'Company Setup' on the left navigation bar.", "Admin types the Legal Corporate Name into the 'Company Name' text field.", "Admin uploads the Corporate Logo via the 'Upload Image' button.", "Admin inputs statutory identifiers: PAN Number, TAN Number, Registration Number."] },
      { title: "Step 2: Geographic Branch Creation", items: ["Admin clicks the blue 'Add New Branch' button.", "Admin inputs 'Branch Name' (e.g., 'Mumbai Manufacturing Hub').", "Admin selects the 'State' from a predefined dropdown menu.", "Admin assigns a specific 'Holiday Calendar' from a dropdown."] },
      { title: "Step 3: Department & Designation Matrix", items: ["Admin navigates to 'Master Settings' -> 'Departments'.", "Admin clicks 'Add', typing names like 'Sales', 'IT', 'Production'.", "Admin navigates to 'Designations', clicks 'Add New', types 'Senior Manager', and selects 'Sales' from the linked-department dropdown."] }
    ]
  },
  {
    id: "02",
    title: "Roles, Permissions & Security Governance",
    valueProp: "Absolute data security and compartmentalization without IT department intervention. Let operations manage operations securely.",
    steps: [
      { title: "Step 1: Grade Rule Configuration", items: ["Admin clicks 'Create Grade' (e.g., 'Executive Band A').", "Admin sets financial limits utilizing text fields: 'Max Travel Reimbursement = ?15,000/month'."] },
      { title: "Step 2: Granular Access Control (RBAC)", items: ["Admin opens the 'User Roles' dashboard.", "Admin selects a user profile and sees a grid of exactly 50 checkboxes representing system features.", "Admin checks the 'View Payroll' and 'Process Salary' boxes for the Finance Head.", "Admin leaves the 'Edit Attendance' box completely unchecked to prevent tampering."] },
      { title: "Step 3: Emergency Security Protocols", items: ["Admin opens the 'Active Users' grid.", "Admin highlights a suspicious account and clicks the red 'Force Password Reset' button.", "System instantly logs the user out and locks the screen until a new password is authenticated via email OTP."] }
    ]
  },
  {
    id: "03",
    title: "Core HR & Digital Onboarding Workflow",
    valueProp: "Shrinks onboarding time from days to minutes with self-service KYC.",
    steps: [
      { title: "Step 1: The 'New Hire' Profile Form", items: ["HR clicks 'Add Employee' to open the 4-part onboarding wizard.", "Part 1 (Personal): HR inputs First Name, Last Name, standard Date of Birth from a calendar picker, and selects 'Blood Group' from a dropdown.", "Part 2 (Corporate): HR selects 'Date of Joining', chooses the assigned 'Branch' and 'Department', and selects the 'Reporting Manager' from a searchable dropdown list."] },
      { title: "Step 2: Financial Routing Configuration", items: ["Part 3 (Bank Details): HR inputs the '12-digit Account Number', re-types for confirmation, inputs the exact 'IFSC Code', and selects 'Bank Name'.", "System automatically locks this field after the first payroll run; future changes require a 'Maker-Checker' approval."] },
      { title: "Step 3: Comprehensive Document Vault (KYC)", items: ["Employee logs into their self-service dashboard on day one.", "Employee clicks 'My Documents'.", "Employee types their '12-digit Aadhaar Number' into the text box and clicks 'Choose File' to upload the PDF.", "Employee repeats this strictly for PAN Card, 10th Marksheet, and Cancelled Cheque."] }
    ]
  },
  {
    id: "04",
    title: "Shift Rosters & Zero-Error Attendance Policies",
    valueProp: "Autonomous time tracking that prevents time-theft without manager micromanagement.",
    steps: [
      { title: "Step 1: Shift Template Creation", items: ["HR clicks 'Add Shift Policy'.", "HR types 'General Shift', sets 'Start Time = 09:30 AM', sets 'End Time = 06:30 PM'.", "HR configures breaks: 'Lunch Break Duration = 60 Minutes'."] },
      { title: "Step 2: Penalty & Grace Period Configuration", items: ["HR checks the box 'Enable Late Mark Penalty'.", "HR types '15' in the 'Allowed Grace Minutes' box.", "HR configures the rule: 'If employee is late more than 3 times in a month, deduct 0.5 days from Casual Leave balance.'"] },
      { title: "Step 3: Roster Assignment", items: ["HR opens the 'Monthly Roster' grid view.", "HR selects an employee row, clicks a calendar date, and selects 'Night Shift' from the dropdown to override the standard schedule."] }
    ]
  },
  {
    id: "05",
    title: "Biometric Logic & Exception Management",
    valueProp: "AI-driven punch anomaly resolution.",
    steps: [
      { title: "Step 1: Daily Punch Interpretation", items: ["Employee presses their thumb on the physical scanner at the office door.", "System receives the exact time: '09:47 AM'.", "System checks the '09:30 AM' shift start and the '15-minute' grace period.", "System highlights the employee's grid box in 'Red' and labels it 'Late Arrival'."] },
      { title: "Step 2: Attendance Regularization", items: ["Employee forgot to punch out due to a client meeting.", "Employee logs in, clicks 'Regularize Attendance', selects the date, inputs '06:30 PM', types 'At client site' in the remark box, and clicks 'Submit'.", "Reporting manager receives a dashboard alert, reviews the remark, and clicks 'Approve'. Time turns from Red to Green."] },
      { title: "Step 3: Overtime (OT) Approval Workflow", items: ["System detects a punch-out at '09:30 PM' (3 hours past shift end).", "System parks these 3 hours in the 'Pending OT' tab.", "Manager clicks the 'OT Dashboard', selects the checkbox next to the 3 hours, and clicks the green 'Approve for Payout' button."] }
    ]
  },
  {
    id: "06",
    title: "Leave Policy Engine & Encashment",
    valueProp: "Fully compliant leave liabilities managed automatically at the end of the fiscal year.",
    steps: [
      { title: "Step 1: Leave Bucket Definitions", items: ["HR clicks 'Add Leave Type', types 'Earned Leave (EL)'.", "HR sets the 'Annual Quota' to '18 days'.", "HR checks the box 'Enable Carry Forward' and types 'Max Limit = 45 days'."] },
      { title: "Step 2: Leave Application & Approval", items: ["Employee clicks 'Apply Leave'.", "Employee selects 'Sick Leave' from dropdown, clicks the start and end dates on the pop-up calendar, and clicks 'Submit Request'.", "Manager reviews the team calendar to ensure adequate staffing, then clicks 'Approve'."] },
      { title: "Step 3: Encashment Value Calculation", items: ["At year-end, system scans the 'Earned Leave' bucket.", "If Employee A has 55 days (10 days over the 45-day limit), system automatically flags the 10 days.", "System divides the employee's Basic Salary by 30, multiplies by 10, and injects that exact Rupee amount into the 'Leave Encashment' field for the next payroll cycle."] }
    ]
  },
  {
    id: "07",
    title: "Payroll Settings & Salary Structuring",
    valueProp: "Dynamic salary logic eliminates manual spreadsheet computation across thousands of variables.",
    steps: [
      { title: "Step 1: Earnings Configuration", items: ["Finance Admin opens 'Salary Components'.", "Clicks 'Add Earning', types 'Basic Pay', selects calculation type 'Percentage of Gross', and inputs '50%'.", "Clicks 'Add Earning', types 'HRA', selects calculation type 'Percentage of Basic', and inputs '40%'."] },
      { title: "Step 2: Statutory Deductions Configuration", items: ["Finance checks the box 'Enable Provident Fund (PF)'.", "Sets employee deduction rule: '12% of Basic Pay'.", "Finance checks 'Enable ESI' and sets the rule: '0.75% of Gross Pay'."] },
      { title: "Step 3: Assigning Structures to Employees", items: ["HR opens an employee profile, types '?1,200,000' in the 'Annual CTC' box, and clicks 'Generate Structure'.", "System automatically populates exactly ?50,000 month to Basic, ?20,000 to HRA, and outputs the exact monthly Net Take-Home pay."] }
    ]
  },
  {
    id: "08",
    title: "End-to-End Payroll Execution SOP",
    valueProp: "Payroll lock and disbursement happens in minutes, with zero compliance errors.",
    steps: [
      { title: "Step 1: The Pre-Payroll Health Check", items: ["On the 27th of the month, Finance clicks the 'Run Salary Health Check' button.", "System displays a dashboard of critical blockers: '3 Employees Missing PAN', '1 Employee with Negative Net Pay'.", "Finance corrects these exact data points before proceeding."] },
      { title: "Step 2: Arrear Calculations", items: ["HR inputs a backdated promotion.", "System calculates the exact difference for previous months, appending a line item called 'Basic Arrears' into the current processing table."] },
      { title: "Step 3: Bonus Processing", items: ["Finance opens 'Bonus Module', selects 'Diwali Bonus', inputs '?5,000 flat', and selects 'Apply to All Active Employees'.", "System injects this seamlessly into the earnings column."] },
      { title: "Step 4: One-Click Processing & Payslips", items: ["Finance selects 'October' and 'All Branches' from two dropdowns, then clicks the large 'Process Payroll' button.", "System locks all edits, calculates attendance multipliers, subtracts loans, and generates the final grid.", "Finance clicks 'Publish Payslips', immediately generating branded PDFs downloadable by every employee from their portal."] }
    ]
  },
  {
    id: "09",
    title: "Financial Assistance (Loans & Advances)",
    valueProp: "Self-managing ledger that automatically stops deduction when paid off.",
    steps: [
      { title: "Step 1: Loan Application", items: ["Employee clicks 'Request Loan', selects 'Personal Advance', inputs '?100,000', and clicks 'Submit'."] },
      { title: "Step 2: EMI Setup & Auto-Deduction", items: ["Finance approves and inputs 'Repayment Months = 10'.", "System generates an exact schedule: '?10,000 deduction per month for 10 months'.", "During payroll execution, the system automatically checks this schedule, deducts ?10,000, and updates the remaining balance to ?90,000. It strictly stops deducting when the balance hits zero."] }
    ]
  },
  {
    id: "10",
    title: "Income Tax (TDS) & Form 12BB Proofs",
    valueProp: "Real-time tax projection ensures accuracy; eliminates year-end rush files.",
    steps: [
      { title: "Step 1: TDS Projection Engine", items: ["Finance clicks 'Run Tax Projections'.", "System calculates total yearly earnings, compares against standard tax slabs, and outputs exactly how much TDS must be deducted this month."] },
      { title: "Step 2: Investment Declarations Window", items: ["In January, HR clicks 'Open IT Declaration Window'.", "Employee logs in, navigates to the '80C Investments' tab, types '?150,000' in the 'PPF' box, and uploads the bank receipt."] },
      { title: "Step 3: Real-Time Tax Recalibration", items: ["Finance reviews the uploaded receipt and clicks 'Accept Proof'.", "System instantly recalculates the employee's taxable income, lowering their TDS deduction for the remaining months."] },
      { title: "Step 4: Form 16 Automation", items: ["At year-end, Finance clicks 'Generate Form 16'. System compiles all 12 payroll months, taxes, and approved proofs into the official government PDF template automatically."] }
    ]
  },
  {
    id: "11",
    title: "Full & Final Settlement (Separation)",
    valueProp: "Mathematical closure on exiting employees, bundling all dues cleanly.",
    steps: [
      { title: "Step 1: Resignation & Notice Tracking", items: ["Employee clicks 'Submit Resignation' and selects their requested 'Last Working Day'.", "System checks their grade, calculates the mandatory 90-day notice period, and displays: 'Notice Shortfall = 20 Days'."] },
      { title: "Step 2: Gratuity & Final Ledger Assembly", items: ["Finance opens the 'F&F Dashboard' for the exiting employee.", "System recognizes the employee has 6 years of tenure and automatically calculates Gratuity (15 days basic per continuous year).", "System aggregates: (Pending Salary) + (Leave Encashment) + (Gratuity) - (Notice Period Penalty) - (Pending Loan of ?15,000) = Final Payout Amount.", "Finance clicks 'Settle & Archive', permanently disabling the employee's login."] }
    ]
  },
  {
    id: "12",
    title: "Custom Data Exports & BI Dashboard",
    valueProp: "Plug-and-play architectural hooks for corporate banking files.",
    steps: [
      { title: "Step 1: The Report Builder Tool", items: ["HR clicks 'Custom Report Maker'.", "HR sees a list of checkboxes. HR checks strictly: 'Emp ID', 'Emp Name', 'Bank Name', 'Account Number', and 'Net Pay'."] },
      { title: "Step 2: Applying Cross-Filters", items: ["HR clicks the 'Add Filter' dropdown.", "Selects 'Branch equals Pune'. Selects 'Employment Status equals Active'. Selects 'Net Pay greater than ?50,000'."] },
      { title: "Step 3: Export Execution", items: ["HR clicks 'Generate Data'.", "A grid renders on the screen. HR clicks 'Export to Excel'.", "The system downloads a perfectly formatted sheet ready to be uploaded directly into the corporate banking portal for one-click salary disbursement."] }
    ]
  }
];

function App() {
  return (
    <>
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      <div className="blob blob-3"></div>

      {/* Hero Section */}
      <section className="hero-section">
         <FadeIn delay={100}>
            <img src="/logo.png" alt="MRAC Logo" className="real-logo" />
         </FadeIn>
         <FadeIn delay={300}>
            <h1 className="hero-title">Human Resource<br/>Management System</h1>
         </FadeIn>
         <FadeIn delay={500}>
            <p className="hero-subtitle">Making Employment Easy</p>
         </FadeIn>
         <div className="scroll-indicator">
            <div></div>
         </div>
      </section>

      {/* Slide 2: KPI Dashboard Mockup */}
      <section className="kpi-section">
        <FadeIn>
          <div className="kpi-header">
            <h2>System Scale &amp; Capabilities</h2>
            <p><strong>Executive Value:</strong> Complete automation mapping scaling infinitely with business size, creating a zero-touch architecture.</p>
          </div>
        </FadeIn>
        
        <div className="kpi-grid">
          <FadeIn delay={100}><div className="kpi-card"><h3>12</h3><p>Comprehensive Modules</p></div></FadeIn>
          <FadeIn delay={200}><div className="kpi-card"><h3>8</h3><p>Customizable Roles</p></div></FadeIn>
          <FadeIn delay={300}><div className="kpi-card"><h3>100%</h3><p>Automated Payroll</p></div></FadeIn>
          <FadeIn delay={400}><div className="kpi-card"><h3>Zero</h3><p>Touch Statutory Compliance</p></div></FadeIn>
          <FadeIn delay={500}><div className="kpi-card"><h3>ms</h3><p>Real-time Biometric Syncing</p></div></FadeIn>
        </div>
      </section>

      {/* Module Generator - Deeply Nested Workflows Mapping */}
      {MODULES.map((module) => (
        <React.Fragment key={module.id}>
          {/* Module Visual Breakpoint Separator */}
          <div className="module-separator"></div>

          <section className="module-container">
            <span className="module-bg-num">{module.id}</span>
            <div className="module-grid">
              
              {/* The Sticky Left Column */}
              <div className="col-left">
                <div className="sticky-wrapper">
                   <FadeIn>
                     <span className="badge">Module {module.id}</span>
                     <h2 className="module-title">{module.title}</h2>
                     <div className="value-prop-box">
                       <h4>Executive Value Proposition</h4>
                       <p>{module.valueProp}</p>
                     </div>
                   </FadeIn>
                </div>
              </div>

              {/* The Right Column Pipeline Details */}
              <div className="col-right">
                <div className="pipeline">
                  {module.steps.map((step, idx) => (
                    <FadeIn key={idx}>
                      <div className="step-card">
                        <h3>{step.title}</h3>
                        <ul>
                          {step.items.map((item, itemIdx) => (
                            <li key={itemIdx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </FadeIn>
                  ))}
                  
                  {/* Overview Scroller (after all pipeline steps are passed) */}
                  <FadeIn delay={300}>
                    <div className="module-overview">
                      <h4>{module.title} Summary</h4>
                      <div className="overview-scroll">
                        {module.steps.map((step, idx) => (
                          <div key={idx} className="overview-item">
                            <strong>{step.title}</strong>
                          </div>
                        ))}
                      </div>
                    </div>
                  </FadeIn>
                </div>
              </div>

            </div>
          </section>
        </React.Fragment>
      ))}

      {/* Closing Hero Section */}
      <section className="close-section">
         <FadeIn delay={100}>
            <img src="/logo.png" alt="MRAC Logo" className="real-logo" style={{ animation: "none", marginBottom: "2rem" }} />
         </FadeIn>
         <FadeIn delay={300}>
            <h1 className="hero-title" style={{ fontSize: "clamp(3rem, 10vw, 10rem)", color: "var(--text-main)", background: "none", webkitTextFillColor: "unset" }}>
              Thank You
            </h1>
         </FadeIn>
         <FadeIn delay={500}>
            <p className="hero-subtitle">Making Employment Easy</p>
            <div className="close-footer">
              <span>www.mracc.co.in</span>
              <span>�</span>
              <span>www.hrmsonline.in</span>
            </div>
         </FadeIn>
      </section>

    </>
  );
}

export default App;
