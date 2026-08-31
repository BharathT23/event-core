import { useLocation, useNavigate } from "react-router-dom";
import "../styles/generatedForm.css";

function GeneratedForm() {

  const location = useLocation();
  const navigate = useNavigate();

  const {
    businessData,
    selectedFields,
    designSettings
  } = location.state || {};

  const settings = designSettings || {};

  // ================================
  // DEFAULT VALUES
  // ================================

  const primaryColor =
    settings.primaryColor || "#5b3df5";

  const businessBg =
    settings.businessBg || "#2f3674";

  const formBg =
    settings.formBg || "#ffffff";

  const textColor =
    settings.textColor || "#ffffff";

  const formTextColor =
    settings.formTextColor || "#222222";

  const fontFamily =
    settings.fontFamily || "Poppins";

  const layout =
    settings.layout || "split";

  const businessPosition =
    settings.businessPosition || "left";

  const splitRatio =
    settings.splitRatio || "50-50";

  const inputRadius =
    settings.inputRadius ?? 10;

  const inputHeight =
    settings.inputHeight ?? 45;

  const fieldSpacing =
    settings.fieldSpacing ?? 16;

  const formPadding =
    settings.formPadding ?? 30;

  const buttonColor =
    settings.buttonColor || primaryColor;

  const buttonRadius =
    settings.buttonRadius ?? 10;

  const buttonPadding =
    settings.buttonPadding ?? 14;

  const buttonWidth =
    settings.buttonWidth ?? 100;

  const buttonPosition =
    settings.buttonPosition || "center";

  const cardRadius =
    settings.cardRadius ?? 24;

  const cardWidth =
    settings.cardWidth ?? 90;

  // ================================
  // SPLIT WIDTH
  // ================================

  function getBusinessWidth() {

    if (splitRatio === "40-60") {
      return "40%";
    }

    if (splitRatio === "60-40") {
      return "60%";
    }

    return "50%";
  }

  function getFormWidth() {

    if (splitRatio === "40-60") {
      return "60%";
    }

    if (splitRatio === "60-40") {
      return "40%";
    }

    return "50%";
  }

  // ================================
  // BUSINESS BACKGROUND
  // ================================

  function getBusinessBackground() {

    if (settings.useGradient) {

      return `linear-gradient(
        135deg,
        ${settings.gradientStart || businessBg},
        ${settings.gradientEnd || businessBg}
      )`;

    }

    return businessBg;
  }

  // ================================
  // RENDER FIELD
  // ================================

  function renderField(field) {

    const fieldStyle = {

      marginBottom:
        `${fieldSpacing}px`

    };

    const inputStyle = {

      height:
        `${inputHeight}px`,

      borderRadius:
        `${inputRadius}px`,

      fontFamily:
        fontFamily

    };

    switch (field.type) {

      case "text":
      case "email":
      case "password":
      case "number":
      case "tel":
      case "date":

        return (

          <div
            key={field.id}
            className="form-group"
            style={fieldStyle}
          >

            <label>
              {field.label}
            </label>

            <input
              type={field.type}
              placeholder={`Enter ${field.label}`}
              style={inputStyle}
            />

          </div>

        );

      case "textarea":

        return (

          <div
            key={field.id}
            className="form-group"
            style={fieldStyle}
          >

            <label>
              {field.label}
            </label>

            <textarea
              placeholder={`Enter ${field.label}`}
              style={{
                borderRadius:
                  `${inputRadius}px`,

                fontFamily:
                  fontFamily
              }}
            />

          </div>

        );

      case "checkbox":

        return (

          <div
            key={field.id}
            className="checkbox-group"
            style={fieldStyle}
          >

            <input type="checkbox" />

            <span>
              {field.label}
            </span>

          </div>

        );

      case "button":

        return (

          <div
            key={field.id}
            className="dynamic-button-wrapper"

            style={{

              display: "flex",

              justifyContent:

                buttonPosition === "left"
                  ? "flex-start"

                  : buttonPosition === "right"
                    ? "flex-end"

                    : "center",

              marginBottom:
                `${fieldSpacing}px`

            }}
          >

            <button
              className="submit-btn"

              style={{

                width:
                  `${buttonWidth}%`,

                background:
                  buttonColor,

                borderRadius:
                  `${buttonRadius}px`,

                padding:
                  `${buttonPadding}px`

              }}
            >

              {field.label}

            </button>

          </div>

        );

      case "select":

        return (

          <div
            key={field.id}
            className="form-group"
            style={fieldStyle}
          >

            <label>
              {field.label}
            </label>

            <select style={inputStyle}>

              {field.options?.map(
                (item, index) => (

                  <option key={index}>
                    {item}
                  </option>

                )
              )}

            </select>

          </div>

        );

      case "range":

        return (

          <div
            key={field.id}
            className="form-group"
            style={fieldStyle}
          >

            <label>
              {field.label}
            </label>

            <input
              type="range"
              min={field.min || 0}
              max={field.max || 10}
            />

            <div className="range-values">

              <span>
                {field.min || 0} (Fresher)
              </span>

              <span>
                {field.max || 10}+ Years
              </span>

            </div>

          </div>

        );

      case "link":

        return (

          <div
            key={field.id}
            className="generated-link"
            style={fieldStyle}
          >

            <a
              href="/"
              onClick={(e) =>
                e.preventDefault()
              }

              style={{
                color: primaryColor
              }}
            >

              {field.label}

            </a>

          </div>

        );

      default:

        return null;

    }

  }

  // ================================
  // BUSINESS SIDE
  // ================================

  const businessSide = (

    <div
      className="business-card"

      style={{

        width:
          layout === "split"
            ? getBusinessWidth()
            : "100%",

        background:
          getBusinessBackground(),

        color:
          textColor,

        fontFamily:
          fontFamily

      }}
    >

      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >

        ← Back

      </button>


      {settings.logo && (

        <div
          className="final-logo-wrapper"

          style={{

            justifyContent:

              settings.logoPosition === "right"
                ? "flex-end"

                : settings.logoPosition === "center"
                  ? "center"

                  : "flex-start"

          }}
        >

          <div
            style={{
              display: "flex",

              justifyContent:
                settings.logoPosition === "left"
                  ? "flex-start"
                  : settings.logoPosition === "right"
                    ? "flex-end"
                    : "center",

              width: "100%",
              marginBottom: `${settings.logoMargin ?? 15}px`
            }}
          >
            <img
              src={settings.logo}
              alt="Business Logo"
              style={{
                width: `${settings.logoSize ?? 70}px`,
                height: "auto",
                padding: `${settings.logoPadding ?? 0}px`,
                borderRadius: `${settings.logoRadius ?? 0}px`,
                objectFit: "contain",
                display: "block"
              }}
            />
          </div>
        </div>

      )}


      <span className="final-business-badge">

        EVENTCORE PLATFORM

      </span>


      <h1 className="business-title">

        {businessData?.businessName ||
          "EventCore"}

      </h1>


      <p className="business-desc">

        {businessData?.description ||

          "Create dynamic forms for events, registrations, webinars and login pages."}

      </p>


      <div className="info-section">

        <div className="info-block">

          <h4>
            Business Category
          </h4>

          <p>

            {businessData?.category ||
              "Technology"}

          </p>

        </div>


        <div className="info-block">

          <h4>
            Who Can Use
          </h4>

          <div className="business-users">

            {businessData?.whoCanUse?.length > 0

              ? businessData.whoCanUse.map(
                (user, index) => (

                  <span
                    key={index}
                    className="user-chip"
                  >

                    ✓ {user}

                  </span>

                )
              )

              : (

                <span className="user-chip">

                  ✓ Everyone

                </span>

              )}

          </div>

        </div>

      </div>


      <div className="feature-card">

        <h3>
          ⚡ {businessData?.highlight1Title}
        </h3>

        <p>
          {businessData?.highlight1Description}
        </p>

      </div>

      <div className="feature-card">

        <h3>
          🔒 {businessData?.highlight2Title}
        </h3>

        <p>
          {businessData?.highlight2Description}
        </p>

      </div>

      <div className="stats">

        {businessData?.stats?.map((stat) => (

          <div key={stat.id}>
            <h2>{stat.value}</h2>
            <span>{stat.label}</span>
          </div>

        ))}

      </div>

    </div>

  );

  // ================================
  // FORM SIDE
  // ================================

  const formSide = (

    <div
      className="generated-card"

      style={{

        width:
          layout === "split"
            ? getFormWidth()
            : "100%",

        background:
          formBg,

        color:
          formTextColor,

        padding:
          `${formPadding}px`,

        fontFamily:
          fontFamily

      }}
    >

      <h1
        style={{
          color: primaryColor
        }}
      >

        Create Your Form

      </h1>

      <p className="generated-subtitle">

        Complete the details below
        to continue.

      </p>

      {selectedFields?.length > 0 ? (

        <div
          className={`generated-fields-grid ${selectedFields.length <= 6
              ? "few-fields"
              : "many-fields"
            }`}
        >
            {selectedFields.map(renderField)}
        </div>

      ) : (

        <div className="no-fields-message">

          <h3>
            No Fields Selected
          </h3>

          <p>
            Go back and select fields
            before generating the form.
          </p>

        </div>

      )}

    </div>

  );

  // ================================
  // RETURN
  // ================================

  return (

    <div
      className="generated-page"

      style={{

        backgroundColor:
          settings.pageBgColor ||
          "#eef2ff",

        backgroundImage:
          settings.pageBgImage

            ? `url(${settings.pageBgImage})`

            : "none",

        backgroundSize:
          "cover",

        backgroundPosition:
          "center",

        fontFamily:
          fontFamily

      }}
    >

      <div
        className={
          layout === "single"
            ? "generated-container single-final-layout"
            : "generated-container"
        }

        style={{

          width:
            `${cardWidth}%`,

          borderRadius:
            `${cardRadius}px`,

          flexDirection:

            layout === "split" &&
              businessPosition === "right"

              ? "row-reverse"

              : layout === "split"
                ? "row"

                : "column"

        }}
      >

        {businessSide}

        {formSide}

      </div>

    </div>

  );

}

export default GeneratedForm;