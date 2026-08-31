import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { BusinessContext } from "../context/BusinessContext";

function BusinessForm() {
  const navigate = useNavigate();

  const { businessData, setBusinessData } =
    useContext(BusinessContext);

  const [user, setUser] = useState("");
  const [page, setPage] = useState("");

  const handleAddUser = () => {
    if (user.trim() === "") return;

    setBusinessData({
      ...businessData,
      whoCanUse: [...businessData.whoCanUse, user],
    });

    setUser("");
  };

  const handleContinue = () => {
    if (!page) {
      alert("Please select a page.");
      return;
    }

    navigate(`/${page}`);
  };

  return (
    <div className="business-form">

      {/* HEADER */}

      <div className="business-header">

        <div className="business-brand">
          <span className="brand-dot"></span>
          EVENTCORE
          <span>FORM BUILDER</span>
        </div>

        <h1>Set up your business</h1>

        <p>
          Add your business details to personalize your
          form-building experience.
        </p>

      </div>


      {/* SECTION 1 */}

      <section className="business-section">

        <div className="section-heading">

          <span className="section-number">
            01
          </span>

          <div>
            <h2>Business Details</h2>
            <p>
              Tell us a little about your business.
            </p>
          </div>

        </div>


        <div className="business-fields">

          <div className="form-field full-field">

            <label>
              Business Name
            </label>

            <input
              type="text"
              placeholder="Enter your business name"
              value={businessData.businessName}
              onChange={(e) =>
                setBusinessData({
                  ...businessData,
                  businessName: e.target.value,
                })
              }
            />

          </div>


          <div className="form-field full-field">

            <label>
              Description
            </label>

            <textarea
              placeholder="Tell us briefly about your business..."
              value={businessData.description}
              onChange={(e) =>
                setBusinessData({
                  ...businessData,
                  description: e.target.value,
                })
              }
            />

          </div>


          <div className="form-field full-field">

            <label>
              Business Category
            </label>

            <select
              value={businessData.category}
              onChange={(e) =>
                setBusinessData({
                  ...businessData,
                  category: e.target.value,
                })
              }
            >

              <option value="">
                Select your business category
              </option>

              <option value="Technology">
                Technology
              </option>

              <option value="Education">
                Education
              </option>

              <option value="Healthcare">
                Healthcare
              </option>

              <option value="Finance">
                Finance
              </option>

              <option value="E-Commerce">
                E-Commerce
              </option>

              <option value="Travel">
                Travel
              </option>

              <option value="CRM">
                CRM
              </option>

              <option value="Other">
                Other
              </option>

            </select>

          </div>


          <div className="form-field full-field">

            <label>
              Who Can Use
            </label>

            <div className="user-input">

              <input
                type="text"
                placeholder="Example: Admin, Manager, Customer"
                value={user}
                onChange={(e) =>
                  setUser(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddUser();
                  }
                }}
              />

              <button
                type="button"
                onClick={handleAddUser}
              >
                + Add
              </button>

            </div>


            {businessData.whoCanUse.length > 0 && (

              <ul className="users-list">

                {businessData.whoCanUse.map(
                  (item, index) => (

                    <li key={index}>
                      <span>✓</span>
                      {item}
                    </li>

                  )
                )}

              </ul>

            )}

          </div>

        </div>

      </section>


      {/* SECTION 2 */}

      <section className="business-section">

        <div className="section-heading">

          <span className="section-number">
            02
          </span>

          <div>

            <h2>
              Final Page Content
            </h2>

            <p>
              Customize the professional content
              displayed on your final page.
            </p>

          </div>

        </div>


        {/* HIGHLIGHTS */}

        <div className="highlight-grid">

          <div className="highlight-card">

            <div className="highlight-badge">
              HIGHLIGHT 01
            </div>

            <div className="form-field">

              <label>
                Title
              </label>

              <input
                type="text"
                placeholder="Powerful Business Solutions"
                value={businessData.highlight1Title}
                onChange={(e) =>
                  setBusinessData({
                    ...businessData,
                    highlight1Title:
                      e.target.value,
                  })
                }
              />

            </div>


            <div className="form-field">

              <label>
                Description
              </label>

              <textarea
                placeholder="Enter a short description..."
                value={
                  businessData.highlight1Description
                }
                onChange={(e) =>
                  setBusinessData({
                    ...businessData,
                    highlight1Description:
                      e.target.value,
                  })
                }
              />

            </div>

          </div>


          <div className="highlight-card">

            <div className="highlight-badge">
              HIGHLIGHT 02
            </div>

            <div className="form-field">

              <label>
                Title
              </label>

              <input
                type="text"
                placeholder="Built for Your Team"
                value={businessData.highlight2Title}
                onChange={(e) =>
                  setBusinessData({
                    ...businessData,
                    highlight2Title:
                      e.target.value,
                  })
                }
              />

            </div>


            <div className="form-field">

              <label>
                Description
              </label>

              <textarea
                placeholder="Enter a short description..."
                value={
                  businessData.highlight2Description
                }
                onChange={(e) =>
                  setBusinessData({
                    ...businessData,
                    highlight2Description:
                      e.target.value,
                  })
                }
              />

            </div>

          </div>

        </div>


        {/* STATISTICS */}

        <div className="statistics-section">

          <div className="statistics-header">

            <h3>
              Business Statistics
            </h3>

            <p>
              Add key numbers that highlight
              your business impact.
            </p>

          </div>


          <div className="business-stats-inputs">

            {businessData.stats.map(
              (stat, index) => (

                <div
                  className="stat-input-card"
                  key={stat.id}
                >

                  <div className="stat-card-number">
                    0{index + 1}
                  </div>

                  <div className="form-field">

                    <label>
                      Value
                    </label>

                    <input
                      type="text"
                      placeholder="350+"
                      value={stat.value}
                      onChange={(e) => {

                        const updatedStats = [
                          ...businessData.stats,
                        ];

                        updatedStats[index] = {
                          ...updatedStats[index],
                          value: e.target.value,
                        };

                        setBusinessData({
                          ...businessData,
                          stats: updatedStats,
                        });

                      }}
                    />

                  </div>


                  <div className="form-field">

                    <label>
                      Label
                    </label>

                    <input
                      type="text"
                      placeholder="Businesses"
                      value={stat.label}
                      onChange={(e) => {

                        const updatedStats = [
                          ...businessData.stats,
                        ];

                        updatedStats[index] = {
                          ...updatedStats[index],
                          label: e.target.value,
                        };

                        setBusinessData({
                          ...businessData,
                          stats: updatedStats,
                        });

                      }}
                    />

                  </div>

                </div>

              )
            )}

          </div>

        </div>

      </section>


      {/* TEMPLATE */}

      <section className="template-section">

        <div className="template-info">

          <span className="template-icon">
            ◈
          </span>

          <div>

            <h3>
              Choose your template
            </h3>

            <p>
              Select the type of form you want
              to start building.
            </p>

          </div>

        </div>


        <div className="template-select-wrapper">

          <select
            value={page}
            onChange={(e) =>
              setPage(e.target.value)
            }
          >

            <option value="">
              Select a template
            </option>

            <option value="login">
              Login
            </option>

            <option value="registration">
              Registration
            </option>

            <option value="event">
              Event
            </option>

            <option value="webinar">
              Webinar
            </option>

          </select>

        </div>

      </section>


      {/* ACTION */}

      <div className="business-actions">

        <div className="action-message">

          <span>✓</span>

          <p>
            Your information will be used to
            personalize your generated form.
          </p>

        </div>

        <button
          className="next-btn"
          onClick={handleContinue}
        >
          Continue to Form Builder

          <span>→</span>
        </button>

      </div>

    </div>
  );
}

export default BusinessForm;