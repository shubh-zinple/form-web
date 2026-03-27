import { useState } from "react";

const initialForm = {
  fullName: "",
  employeeId: "",
  email: "",
  phone: "",
  department: "",
  role: "",
  joinDate: "",
  employmentType: "Full Time",
  address: "",
};

const departments = [
  "Human Resources",
  "Engineering",
  "Sales",
  "Marketing",
  "Finance",
  "Operations",
];

function App() {
  const [formData, setFormData] = useState(initialForm);
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedData(formData);
    setFormData(initialForm);
  };

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <p className="eyebrow">HR Desk</p>
        <h1>Employee Registration Form</h1>
        <p className="hero-copy">
          New employee details yahan fill karo aur submit karke ek quick summary
          dekh lo.
        </p>
      </section>

      <section className="content-grid">
        <form className="employee-form" onSubmit={handleSubmit}>
          <div className="field-grid">
            <label>
              Full Name
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter employee name"
                required
              />
            </label>

            <label>
              Employee ID
              <input
                type="text"
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                placeholder="EMP-1024"
                required
              />
            </label>

            <label>
              Email Address
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@company.com"
                required
              />
            </label>

            <label>
              Phone Number
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                required
              />
            </label>

            <label>
              Department
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              >
                <option value="">Select department</option>
                {departments.map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Job Role
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="Frontend Developer"
                required
              />
            </label>

            <label>
              Joining Date
              <input
                type="date"
                name="joinDate"
                value={formData.joinDate}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Employment Type
              <select
                name="employmentType"
                value={formData.employmentType}
                onChange={handleChange}
              >
                <option value="Full Time">Full Time</option>
                <option value="Part Time">Part Time</option>
                <option value="Contract">Contract</option>
                <option value="Intern">Intern</option>
              </select>
            </label>
          </div>

          <label className="full-width">
            Address
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="4"
              placeholder="Enter employee address"
              required
            />
          </label>

          <button type="submit">Submit Form</button>
        </form>

        <aside className="summary-card">
          <h2>Submitted Details</h2>
          {submittedData ? (
            <dl>
              <div>
                <dt>Name</dt>
                <dd>{submittedData.fullName}</dd>
              </div>
              <div>
                <dt>Employee ID</dt>
                <dd>{submittedData.employeeId}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{submittedData.email}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>{submittedData.phone}</dd>
              </div>
              <div>
                <dt>Department</dt>
                <dd>{submittedData.department}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{submittedData.role}</dd>
              </div>
              <div>
                <dt>Joining Date</dt>
                <dd>{submittedData.joinDate}</dd>
              </div>
              <div>
                <dt>Type</dt>
                <dd>{submittedData.employmentType}</dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>{submittedData.address}</dd>
              </div>
            </dl>
          ) : (
            <p className="empty-state">
              Form submit karne ke baad employee ki details yahan dikhengi.
            </p>
          )}
        </aside>
      </section>
    </main>
  );
}

export default App;
