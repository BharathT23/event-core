import { useState } from "react";
import {
  useLocation,
  useNavigate
} from "react-router-dom";

import "../styles/customizeDesign.css";

function CustomizeDesign() {

  const [showDesktopPreview, setShowDesktopPreview] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const {
    businessData,
    selectedFields
  } = location.state || {};

  // ==========================================
  // ACCORDION
  // ==========================================

  const [activeSection, setActiveSection] =
    useState("theme");

  function toggleSection(section) {

    setActiveSection(
      activeSection === section ? "" : section
    );

  }

  // ==========================================
  // THEME SETTINGS
  // ==========================================

  const [primaryColor, setPrimaryColor] =
    useState("#5b3df5");

  const [businessBg, setBusinessBg] =
    useState("#2f3674");

  const [formBg, setFormBg] =
    useState("#ffffff");

  const [textColor, setTextColor] =
    useState("#ffffff");

  const [useGradient, setUseGradient] =
    useState(false);

  const [gradientStart, setGradientStart] =
    useState("#2f3674");

  const [gradientEnd, setGradientEnd] =
    useState("#4b56a6");

  // ==========================================
  // LAYOUT SETTINGS
  // ==========================================

  const [layout, setLayout] =
    useState("split");

  const [businessPosition, setBusinessPosition] =
    useState("left");

  const [splitRatio, setSplitRatio] =
    useState("50-50");

  // ==========================================
  // BRANDING
  // ==========================================

  const [logo, setLogo] =
    useState(null);

  const [logoPosition, setLogoPosition] =
    useState("left");

  const [logoSize, setLogoSize] =
    useState(70);

  // ==========================================
  // BUTTON SETTINGS
  // ==========================================

  const [buttonPosition, setButtonPosition] =
    useState("center");

  const [buttonWidth, setButtonWidth] =
    useState(100);

  const [buttonColor, setButtonColor] =
    useState("#5b3df5");

  const [buttonRadius, setButtonRadius] =
    useState(10);

  const [buttonPadding, setButtonPadding] =
    useState(14);

  // ==========================================
  // FORM SETTINGS
  // ==========================================

  const [fontFamily, setFontFamily] =
    useState("Poppins");

  const [inputRadius, setInputRadius] =
    useState(10);

  const [inputHeight, setInputHeight] =
    useState(45);

  const [fieldSpacing, setFieldSpacing] =
    useState(16);

  const [formPadding, setFormPadding] =
    useState(30);

  const [formTextColor, setFormTextColor] =
    useState("#222222");


  // ==========================================
  // TYPOGRAPHY SETTINGS
  // ==========================================

  const [headingColor, setHeadingColor] =
    useState("#5b3df5");

  const [headingSize, setHeadingSize] =
    useState(32);

  const [headingWeight, setHeadingWeight] =
    useState(700);

  const [bodyTextColor, setBodyTextColor] =
    useState("#555555");

  const [bodyFontSize, setBodyFontSize] =
    useState(16);

  const [labelColor, setLabelColor] =
    useState("#333333");

  const [labelFontSize, setLabelFontSize] =
    useState(14);

  const [lineHeight, setLineHeight] =
    useState(1.6);

  const [letterSpacing, setLetterSpacing] =
    useState(0);


  // ==========================================
  // ADVANCED LOGO SETTINGS
  // ==========================================

  const [logoPadding, setLogoPadding] =
    useState(0);

  const [logoMargin, setLogoMargin] =
    useState(15);

  const [logoRadius, setLogoRadius] =
    useState(0);


  // ==========================================
  // ADVANCED INPUT SETTINGS
  // ==========================================

  const [inputBgColor, setInputBgColor] =
    useState("#ffffff");

  const [inputBorderColor, setInputBorderColor] =
    useState("#dddddd");

  const [inputBorderWidth, setInputBorderWidth] =
    useState(1);

  const [inputTextColor, setInputTextColor] =
    useState("#222222");


  // ==========================================
  // ADVANCED BUTTON SETTINGS
  // ==========================================

  const [buttonTextColor, setButtonTextColor] =
    useState("#ffffff");

  const [buttonFontSize, setButtonFontSize] =
    useState(16);

  const [buttonFontWeight, setButtonFontWeight] =
    useState(600);

  const [buttonHoverColor, setButtonHoverColor] =
    useState("#4930d4");

  const [buttonShadow, setButtonShadow] =
    useState(15);


  // ==========================================
  // CARD / EFFECT SETTINGS
  // ==========================================

  const [cardShadow, setCardShadow] =
    useState(30);

  const [cardBorderWidth, setCardBorderWidth] =
    useState(0);

  const [cardBorderColor, setCardBorderColor] =
    useState("#dddddd");

  const [sectionGap, setSectionGap] =
    useState(20);

  // ==========================================
  // PAGE SETTINGS
  // ==========================================

  const [pageBgColor, setPageBgColor] =
    useState("#eef2ff");

  const [pageBgImage, setPageBgImage] =
    useState(null);

  const [cardRadius, setCardRadius] =
    useState(24);

  const [cardWidth, setCardWidth] =
    useState(90);

  // ==========================================
  // FILE HANDLERS
  // ==========================================

  function handleLogoChange(event) {

    const file = event.target.files[0];

    if (!file) return;

    const imageUrl =
      URL.createObjectURL(file);

    setLogo(imageUrl);

  }

  function handleBackgroundChange(event) {

    const file = event.target.files[0];

    if (!file) return;

    const imageUrl =
      URL.createObjectURL(file);

    setPageBgImage(imageUrl);

  }

  // ==========================================
  // GENERATE FINAL FORM
  // ==========================================

  function handleGenerateFinalForm() {

    const designSettings = {

      // Theme
      primaryColor,
      businessBg,
      formBg,
      textColor,

      useGradient,
      gradientStart,
      gradientEnd,

      // Layout
      layout,
      businessPosition,
      splitRatio,

      // Branding
      logo,
      logoPosition,
      logoSize,

      // Button
      buttonPosition,
      buttonWidth,
      buttonColor,
      buttonRadius,
      buttonPadding,

      // Form
      fontFamily,
      inputRadius,
      inputHeight,
      fieldSpacing,
      formPadding,
      formTextColor,

      // Typography
      headingColor,
      headingSize,
      headingWeight,
      bodyTextColor,
      bodyFontSize,
      labelColor,
      labelFontSize,
      lineHeight,
      letterSpacing,

      // Advanced Branding
      logoPadding,
      logoMargin,
      logoRadius,

      // Advanced Input
      inputBgColor,
      inputBorderColor,
      inputBorderWidth,
      inputTextColor,

      // Advanced Button
      buttonTextColor,
      buttonFontSize,
      buttonFontWeight,
      buttonHoverColor,
      buttonShadow,

      // Card & Effects
      cardShadow,
      cardBorderWidth,
      cardBorderColor,
      sectionGap,

      // Page
      pageBgColor,
      pageBgImage,
      cardRadius,
      cardWidth

    };

    navigate(
      "/generated-form",
      {
        state: {
          businessData,
          selectedFields,
          designSettings
        }
      }
    );

  }

  // ==========================================
  // LIVE PREVIEW FIELD
  // ==========================================

  function renderPreviewField(field) {

    switch (field.type) {

      case "text":
      case "email":
      case "password":
      case "number":
      case "tel":
      case "date":

        return (

          <div
            className="preview-field"
            key={field.id}
            style={{
              marginBottom:
                `${fieldSpacing}px`
            }}
          >

            <label
              style={{
                color: labelColor,
                fontSize: `${labelFontSize}px`,
                fontFamily: fontFamily,
                fontWeight: 500
              }}
            >
              {field.label}
            </label>

            <input
              type={field.type}
              placeholder={`Enter ${field.label}`}
              readOnly
              style={{
                color: inputTextColor,
                backgroundColor: inputBgColor,
                borderColor: inputBorderColor,
                borderWidth: `${inputBorderWidth}px`,
                borderStyle: "solid",
                borderRadius: `${inputRadius}px`,
                height: `${inputHeight}px`,
                fontFamily: fontFamily,
                fontSize: `${bodyFontSize}px`

              }}
            />


          </div>

        );

       case "textarea":

  return (

    <div
      className="preview-field"
      key={field.id}
      style={{
        marginBottom: `${fieldSpacing}px`
      }}
    >

      <label
        style={{
          color: labelColor,
          fontSize: `${labelFontSize}px`,
          fontFamily: fontFamily,
          fontWeight: 500
        }}
      >
        {field.label}
      </label>

      <textarea
        placeholder={`Enter ${field.label}`}
        readOnly
        style={{
          color: inputTextColor,
          backgroundColor: inputBgColor,
          border: `${inputBorderWidth}px solid ${inputBorderColor}`,
          borderRadius: `${inputRadius}px`,
          fontFamily: fontFamily,
          fontSize: `${bodyFontSize}px`,
          padding: "12px",
          minHeight: "100px",
          resize: "none"
        }}
      />

    </div>

  );
case "checkbox":

  return (

    <div
      className="preview-checkbox"
      key={field.id}
      style={{
        marginBottom: `${fieldSpacing}px`,
        fontFamily: fontFamily
      }}
    >

      <input
        type="checkbox"
        readOnly
        style={{
          accentColor: primaryColor
        }}
      />

      <span
        style={{
          color: labelColor,
          fontSize: `${labelFontSize}px`,
          fontWeight: 500
        }}
      >
        {field.label}
      </span>

    </div>

  );

      case "select":

  return (

    <div
      className="preview-field"
      key={field.id}
      style={{
        marginBottom: `${fieldSpacing}px`
      }}
    >

      <label
        style={{
          color: labelColor,
          fontSize: `${labelFontSize}px`,
          fontFamily: fontFamily,
          fontWeight: 500
        }}
      >
        {field.label}
      </label>

      <select
        style={{
          height: `${inputHeight}px`,
          color: inputTextColor,
          backgroundColor: inputBgColor,
          border: `${inputBorderWidth}px solid ${inputBorderColor}`,
          borderRadius: `${inputRadius}px`,
          fontFamily: fontFamily,
          fontSize: `${bodyFontSize}px`,
          padding: "0 12px"
        }}
      >

        {field.options?.map(
          (option, index) => (

            <option
              key={index}
              value={option}
            >
              {option}
            </option>

          )
        )}

      </select>

    </div>

  );

      case "range":

  return (

    <div
      className="preview-field"
      key={field.id}
      style={{
        marginBottom: `${fieldSpacing}px`
      }}
    >

      <label
        style={{
          color: labelColor,
          fontSize: `${labelFontSize}px`,
          fontFamily: fontFamily,
          fontWeight: 500
        }}
      >
        {field.label}
      </label>

      <input
        type="range"
        min={field.min || 0}
        max={field.max || 10}
        style={{
          width: "100%",
          accentColor: primaryColor
        }}
      />

      <div
        className="preview-range-values"
        style={{
          color: bodyTextColor,
          fontSize: `${Math.max(bodyFontSize - 3, 10)}px`,
          fontFamily: fontFamily
        }}
      >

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
            className="preview-link-wrapper"
            key={field.id}
            style={{
              marginBottom:
                `${fieldSpacing}px`,
                 color: primaryColor,
  fontFamily: fontFamily,
  fontSize: `${bodyFontSize}px`,
  fontWeight: 500
            }}
          >

            <a
              href="/"
              onClick={
                (e) =>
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

      case "button":

        return (

          <div
            className="preview-button-wrapper"
            key={field.id}
            style={{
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
              style={{
                width: `${buttonWidth}%`,
                background: buttonColor,
                color: buttonTextColor,
                fontSize: `${buttonFontSize}px`,
                fontWeight: buttonFontWeight,
                fontFamily: fontFamily,
                borderRadius: `${buttonRadius}px`,
                padding: `${buttonPadding}px`
              }}
            >
              {field.label}
            </button>
          </div>

        );

      default:

        return null;

    }

  }

  // ==========================================
  // BUSINESS PREVIEW
  // ==========================================

  const BusinessPreview = () => (

    <div
      className="preview-business-side"
      style={{

        background:
          useGradient

            ? `linear-gradient(
                135deg,
                ${gradientStart},
                ${gradientEnd}
              )`

            : businessBg,

        color: textColor

      }}
    >

{logo && (

  <div
    className="preview-logo-wrapper"
    style={{
      width: "100%",
      display: "flex",

      justifyContent:
        logoPosition === "left"
          ? "flex-start"
          : logoPosition === "right"
          ? "flex-end"
          : "center"
    }}
  >

    <img
      src={logo}
      alt="Business Logo"
      style={{
        width: `${logoSize}px`,
        height: "auto",
        padding: `${logoPadding}px`,
        marginBottom: `${logoMargin}px`,
        borderRadius: `${logoRadius}px`,
        objectFit: "contain",
        display: "block"
      }}
    />

  </div>

)}

      <span className="preview-small-badge">
        EVENTCORE PLATFORM
      </span>

      <h1
        style={{
          color: headingColor,
          fontSize: `${headingSize}px`,
          fontWeight: headingWeight,
          fontFamily: fontFamily,
          lineHeight: lineHeight,
          letterSpacing: `${letterSpacing}px`
        }}
      >
        {businessData?.businessName || "Your Business"}
      </h1>

      <p
        className="preview-description"
        style={{
          color: bodyTextColor,
          fontSize: `${bodyFontSize}px`,
          lineHeight: lineHeight,
          letterSpacing: `${letterSpacing}px`,
          fontFamily: fontFamily
        }}
      >
        {businessData?.description ||
          "Your business description will appear here."}
      </p>

      <div className="preview-business-detail">

        <strong>
          Business Category
        </strong>

        <span>
          {businessData?.category ||
            "Not Selected"}
        </span>

      </div>

      <div className="preview-business-detail">

        <strong>
          Who Can Use
        </strong>

        <div className="preview-user-tags">

          {businessData?.whoCanUse?.length > 0

            ? businessData.whoCanUse.map(
              (user, index) => (

                <span key={index}>
                  ✓ {user}
                </span>

              )
            )

            : (

              <span>
                No users added
              </span>

            )}

        </div>

      </div>

      <div className="preview-feature">

        <h3
          style={{
            color: headingColor,
            fontFamily: fontFamily,
            fontWeight: headingWeight
          }}
        >
          ✨ {businessData?.highlight1Title ||
            "Powerful Business Solutions"}
        </h3>

        <p
          style={{
            color: bodyTextColor,
            fontSize: `${bodyFontSize}px`,
            lineHeight: lineHeight,
            letterSpacing: `${letterSpacing}px`
          }}
        >
          {businessData?.highlight1Description ||
            "Create flexible digital experiences designed for your business."}
        </p>

      </div>

      <div className="preview-feature">

        <h3
          style={{
            color: headingColor,
            fontFamily: fontFamily,
            fontWeight: headingWeight
          }}
        >
          🚀 {businessData?.highlight2Title ||
            "Built for Your Team"}
        </h3>

        <p
          style={{
            color: bodyTextColor,
            fontSize: `${bodyFontSize}px`,
            lineHeight: lineHeight,
            letterSpacing: `${letterSpacing}px`
          }}
        >
          {businessData?.highlight2Description ||
            "Deliver simple, reliable and customizable experiences for your users."}
        </p>

      </div>

      <div className="preview-stats">
        {businessData?.stats?.map((stat) => (
          <div key={stat.id}>
            <h2>{stat.value}</h2>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>

    </div>

  );

  // ==========================================
  // FORM PREVIEW
  // ==========================================

  const FormPreview = () => (

    <div
      className="preview-form-side"
      style={{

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
          color: headingColor,
          fontSize: `${headingSize}px`,
          fontWeight: headingWeight,
          fontFamily: fontFamily
        }}
      >
        Create Your Form
      </h1>

      <p className="preview-form-subtitle">
        Complete the details below
        to continue.
      </p>

      <div className="preview-fields">

        {selectedFields?.length > 0

          ? selectedFields.map(
            renderPreviewField
          )

          : (

            <div className="empty-preview">

              No fields selected.

            </div>

          )}

      </div>

    </div>

  );

  return (

    <div className="customize-page">

      <div className="customize-studio">

        {/* =========================
            HEADER
        ========================= */}

        <div className="studio-header">

          <div>

            <span className="studio-badge">
              EVENTCORE DESIGN STUDIO
            </span>

            <h1>
              Customize Your Form
            </h1>

            <p>
              Personalize your layout,
              colors, typography and branding.
            </p>

          </div>

          <div className="current-project">

            <span>
              Current Project
            </span>

            <strong>
              {businessData?.businessName ||
                "Untitled Business"}
            </strong>

            <small>
              {selectedFields?.length || 0}
              {" "}fields selected
            </small>

          </div>

        </div>

        {/* =========================
            MAIN BODY
        ========================= */}

        <div className="studio-body">

          {/* =========================
              LEFT SETTINGS
          ========================= */}

          <aside className="settings-panel">

            <div className="settings-title">

              <div>
                <h2>
                  Design Settings
                </h2>

                <p>
                  Customize your final page.
                </p>
              </div>

            </div>

            {/* =========================
                THEME
            ========================= */}

            <div className="accordion-section">

              <button
                className="accordion-header"
                onClick={() =>
                  toggleSection("theme")
                }
              >

                <span>
                  🎨 Theme & Colors
                </span>

                <span>
                  {activeSection === "theme"
                    ? "−"
                    : "+"}
                </span>

              </button>

              {activeSection === "theme" && (

                <div className="accordion-content">

                  <div className="setting-row toggle-row">

                    <div>

                      <label>
                        Gradient Background
                      </label>

                      <small>
                        Apply gradient to
                        business panel.
                      </small>

                    </div>

                    <button
                      className={
                        useGradient
                          ? "toggle active"
                          : "toggle"
                      }
                      onClick={() =>
                        setUseGradient(
                          !useGradient
                        )
                      }
                    >

                      {useGradient
                        ? "ON"
                        : "OFF"}

                    </button>

                  </div>

                  {useGradient && (

                    <>

                      <ColorSetting
                        label="Gradient Start"
                        value={gradientStart}
                        setter={
                          setGradientStart
                        }
                      />

                      <ColorSetting
                        label="Gradient End"
                        value={gradientEnd}
                        setter={
                          setGradientEnd
                        }
                      />

                    </>

                  )}

                  <ColorSetting
                    label="Primary Color"
                    value={primaryColor}
                    setter={setPrimaryColor}
                  />

                  <ColorSetting
                    label="Business Background"
                    value={businessBg}
                    setter={setBusinessBg}
                  />

                  <ColorSetting
                    label="Form Background"
                    value={formBg}
                    setter={setFormBg}
                  />

                  <ColorSetting
                    label="Business Text Color"
                    value={textColor}
                    setter={setTextColor}
                  />

                </div>

              )}

            </div>

            {/* =========================
                LAYOUT
            ========================= */}

            <div className="accordion-section">

              <button
                className="accordion-header"
                onClick={() =>
                  toggleSection("layout")
                }
              >

                <span>
                  ▣ Layout Settings
                </span>

                <span>
                  {activeSection === "layout"
                    ? "−"
                    : "+"}
                </span>

              </button>

              {activeSection === "layout" && (

                <div className="accordion-content">

                  <label className="setting-label">
                    Page Layout
                  </label>

                  <div className="option-grid">

                    <OptionButton
                      text="Split Screen"
                      active={
                        layout === "split"
                      }
                      onClick={() =>
                        setLayout("split")
                      }
                    />

                    <OptionButton
                      text="Single Screen"
                      active={
                        layout === "single"
                      }
                      onClick={() =>
                        setLayout("single")
                      }
                    />

                  </div>

                  {layout === "split" && (

                    <>

                      <label className="setting-label">
                        Business Position
                      </label>

                      <div className="option-grid">

                        <OptionButton
                          text="Left"
                          active={
                            businessPosition ===
                            "left"
                          }
                          onClick={() =>
                            setBusinessPosition(
                              "left"
                            )
                          }
                        />

                        <OptionButton
                          text="Right"
                          active={
                            businessPosition ===
                            "right"
                          }
                          onClick={() =>
                            setBusinessPosition(
                              "right"
                            )
                          }
                        />

                      </div>

                      <label className="setting-label">
                        Split Ratio
                      </label>

                      <div className="option-grid three">

                        {[
                          "50-50",
                          "40-60",
                          "60-40"
                        ].map(
                          (ratio) => (

                            <OptionButton
                              key={ratio}
                              text={
                                ratio.replace(
                                  "-",
                                  ":"
                                )
                              }
                              active={
                                splitRatio ===
                                ratio
                              }
                              onClick={() =>
                                setSplitRatio(
                                  ratio
                                )
                              }
                            />

                          )
                        )}

                      </div>

                    </>

                  )}

                </div>

              )}

            </div>

            {/* =========================
                BRANDING
            ========================= */}

            <div className="accordion-section">

              <button
                className="accordion-header"
                onClick={() =>
                  toggleSection("branding")
                }
              >

                <span>
                  🏢 Branding
                </span>

                <span>
                  {activeSection ===
                    "branding"
                    ? "−"
                    : "+"}
                </span>

              </button>

              {activeSection ===
                "branding" && (

                  <div className="accordion-content">

                    <div className="setting-control">

                      <label>
                        Upload Logo
                      </label>

                      <input
                        type="file"
                        accept="image/*"
                        onChange={
                          handleLogoChange
                        }
                      />

                    </div>

                    {logo && (

                      <div className="uploaded-logo">

                        <img
                          src={logo}
                          alt="Logo Preview"
                        />

                        <button
                          onClick={() =>
                            setLogo(null)
                          }
                        >
                          Remove
                        </button>

                      </div>

                    )}

                    <label className="setting-label">
                      Logo Position
                    </label>

                    <div className="option-grid three">

                      {[
                        "left",
                        "center",
                        "right"
                      ].map(
                        (position) => (

                          <OptionButton
                            key={position}
                            text={
                              position
                                .charAt(0)
                                .toUpperCase() +
                              position.slice(1)
                            }
                            active={
                              logoPosition ===
                              position
                            }
                            onClick={() =>
                              setLogoPosition(
                                position
                              )
                            }
                          />

                        )
                      )}

                    </div>

                    <RangeSetting
                      label="Logo Size"
                      value={logoSize}
                      setter={setLogoSize}
                      min="40"
                      max="180"
                      suffix="px"
                    />

                    <RangeSetting
  label="Logo Padding"
  value={logoPadding}
  setter={setLogoPadding}
  min={0}
  max={50}
  suffix="px"
/>

<RangeSetting
  label="Logo Margin"
  value={logoMargin}
  setter={setLogoMargin}
  min={0}
  max={80}
  suffix="px"
/>

<RangeSetting
  label="Logo Border Radius"
  value={logoRadius}
  setter={setLogoRadius}
  min={0}
  max={100}
  suffix="px"
/>

                  </div>

                )}

            </div>

            {/* =========================
                BUTTON
            ========================= */}

            <div className="accordion-section">

              <button
                className="accordion-header"
                onClick={() =>
                  toggleSection("button")
                }
              >

                <span>
                  🔘 Button Styling
                </span>

                <span>
                  {activeSection === "button"
                    ? "−"
                    : "+"}
                </span>

              </button>

              {activeSection === "button" && (

                <div className="accordion-content">

                  <label className="setting-label">
                    Button Position
                  </label>

                  <div className="option-grid three">

                    {[
                      "left",
                      "center",
                      "right"
                    ].map(
                      (position) => (

                        <OptionButton
                          key={position}
                          text={
                            position
                              .charAt(0)
                              .toUpperCase() +
                            position.slice(1)
                          }
                          active={
                            buttonPosition ===
                            position
                          }
                          onClick={() =>
                            setButtonPosition(
                              position
                            )
                          }
                        />

                      )
                    )}

                  </div>

                  <ColorSetting
                    label="Button Color"
                    value={buttonColor}
                    setter={setButtonColor}
                  />

                  <RangeSetting
                    label="Button Width"
                    value={buttonWidth}
                    setter={setButtonWidth}
                    min="30"
                    max="100"
                    suffix="%"
                  />

                  <RangeSetting
                    label="Border Radius"
                    value={buttonRadius}
                    setter={setButtonRadius}
                    min="0"
                    max="40"
                    suffix="px"
                  />

                  <RangeSetting
                    label="Button Padding"
                    value={buttonPadding}
                    setter={setButtonPadding}
                    min="8"
                    max="30"
                    suffix="px"
                  />

                </div>

              )}

            </div>

            {/* =========================
                FORM
            ========================= */}

            <div className="accordion-section">

              <button
                className="accordion-header"
                onClick={() =>
                  toggleSection("form")
                }
              >

                <span>
                  📝 Form Styling
                </span>

                <span>
                  {activeSection === "form"
                    ? "−"
                    : "+"}
                </span>

              </button>

              {activeSection === "form" && (

                <div className="accordion-content">

                  <div className="setting-control">

                    <label>
                      Font Family
                    </label>

                    <select
                      value={fontFamily}
                      onChange={(e) =>
                        setFontFamily(
                          e.target.value
                        )
                      }
                    >

                      <option value="Poppins">
                        Poppins
                      </option>

                      <option value="Arial">
                        Arial
                      </option>

                      <option value="Georgia">
                        Georgia
                      </option>

                      <option value="Verdana">
                        Verdana
                      </option>

                      <option value="Roboto">
                        Roboto
                      </option>

                    </select>

                  </div>

                  <ColorSetting
                    label="Form Text Color"
                    value={formTextColor}
                    setter={
                      setFormTextColor
                    }
                  />

                  <RangeSetting
                    label="Input Radius"
                    value={inputRadius}
                    setter={setInputRadius}
                    min="0"
                    max="30"
                    suffix="px"
                  />

                  <RangeSetting
                    label="Input Height"
                    value={inputHeight}
                    setter={setInputHeight}
                    min="35"
                    max="70"
                    suffix="px"
                  />

                  <RangeSetting
                    label="Field Spacing"
                    value={fieldSpacing}
                    setter={setFieldSpacing}
                    min="5"
                    max="40"
                    suffix="px"
                  />

                  <RangeSetting
                    label="Form Padding"
                    value={formPadding}
                    setter={setFormPadding}
                    min="10"
                    max="60"
                    suffix="px"
                  />

                </div>

              )}

            </div>

            {/* =========================
    TYPOGRAPHY
========================= */}

            <div className="accordion-section">

              <button
                type="button"
                className="accordion-header"
                onClick={() => toggleSection("typography")}
              >
                <span>🔤 Typography</span>

                <span>
                  {activeSection === "typography" ? "−" : "+"}
                </span>
              </button>

              {activeSection === "typography" && (

                <div className="accordion-content">

                  <div className="setting-control">

                    <label>Font Family</label>

                    <select
                      value={fontFamily}
                      onChange={(e) =>
                        setFontFamily(e.target.value)
                      }
                    >
                      <option value="Poppins">Poppins</option>
                      <option value="Arial">Arial</option>
                      <option value="Roboto">Roboto</option>
                      <option value="Inter">Inter</option>
                      <option value="Montserrat">Montserrat</option>
                      <option value="Open Sans">Open Sans</option>
                      <option value="Georgia">Georgia</option>
                    </select>

                  </div>

                  <ColorSetting
                    label="Heading Color"
                    value={headingColor}
                    setter={setHeadingColor}
                  />

                  <RangeSetting
                    label="Heading Size"
                    value={headingSize}
                    setter={setHeadingSize}
                    min={18}
                    max={60}
                    suffix="px"
                  />

                  <div className="setting-control">

                    <label>Heading Weight</label>

                    <select
                      value={headingWeight}
                      onChange={(e) =>
                        setHeadingWeight(Number(e.target.value))
                      }
                    >
                      <option value={400}>Regular</option>
                      <option value={500}>Medium</option>
                      <option value={600}>Semi Bold</option>
                      <option value={700}>Bold</option>
                      <option value={800}>Extra Bold</option>
                    </select>

                  </div>

                  <ColorSetting
                    label="Body Text Color"
                    value={bodyTextColor}
                    setter={setBodyTextColor}
                  />

                  <RangeSetting
                    label="Body Font Size"
                    value={bodyFontSize}
                    setter={setBodyFontSize}
                    min={12}
                    max={24}
                    suffix="px"
                  />

                  <ColorSetting
                    label="Label Color"
                    value={labelColor}
                    setter={setLabelColor}
                  />

                  <RangeSetting
                    label="Label Font Size"
                    value={labelFontSize}
                    setter={setLabelFontSize}
                    min={10}
                    max={22}
                    suffix="px"
                  />

                  <RangeSetting
                    label="Line Height"
                    value={lineHeight}
                    setter={setLineHeight}
                    min={1}
                    max={2.5}
                    step={0.1}
                  />

                  <RangeSetting
                    label="Letter Spacing"
                    value={letterSpacing}
                    setter={setLetterSpacing}
                    min={0}
                    max={5}
                    step={0.1}
                    suffix="px"
                  />

                </div>

              )}

            </div>


            {/* =========================
    PAGE
========================= */}

            <div className="accordion-section">

              <button
                type="button"
                className="accordion-header"
                onClick={() => toggleSection("page")}
              >

                <span>
                  🖼 Page Styling
                </span>

                <span>
                  {activeSection === "page" ? "−" : "+"}
                </span>

              </button>

              {activeSection === "page" && (

                <div className="accordion-content">

                  <ColorSetting
                    label="Page Background"
                    value={pageBgColor}
                    setter={setPageBgColor}
                  />

                  <div className="setting-control">

                    <label>
                      Background Image
                    </label>

                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleBackgroundChange}
                    />

                  </div>

                  {pageBgImage && (

                    <button
                      className="remove-image-btn"
                      onClick={() =>
                        setPageBgImage(null)
                      }
                    >
                      Remove Background
                    </button>

                  )}

                  <RangeSetting
                    label="Card Radius"
                    value={cardRadius}
                    setter={setCardRadius}
                    min={0}
                    max={50}
                    suffix="px"
                  />

                  <RangeSetting
                    label="Card Width"
                    value={cardWidth}
                    setter={setCardWidth}
                    min={60}
                    max={100}
                    suffix="%"
                  />

                </div>

              )}

            </div>
            {/* =========================
                GENERATE
            ========================= */}

            <div className="generate-final-section">

              <button
                className="generate-final-btn"
                onClick={
                  handleGenerateFinalForm
                }
              >

                Generate Final Form →

              </button>

            </div>

          </aside>

          {/* =========================
              RIGHT LIVE PREVIEW
          ========================= */}

          <main className="preview-panel">

            <div className="preview-header">

              <div>

                <span className="live-dot">
                  ●
                </span>

                <strong>
                  Live Preview
                </strong>

                <p>
                  Changes update instantly
                </p>

              </div>

              <div className="preview-device-buttons">

                <button
  type="button"
  className="device-active"
  onClick={() => setShowDesktopPreview(true)}
>
  🖥 Desktop
</button>

              </div>

            </div>

            <div
              className="preview-area"
              style={{

                backgroundColor:
                  pageBgColor,

                backgroundImage:
                  pageBgImage
                    ? `url(${pageBgImage})`
                    : "none",

                backgroundSize:
                  "cover",

                backgroundPosition:
                  "center"

              }}
            >

              <div
                className={`
                  final-design-preview

                  ${layout === "single"
                    ? "single-preview-layout"
                    : ""
                  }

                  ${businessPosition ===
                    "right"
                    ? "business-preview-right"
                    : ""
                  }

                  ratio-${splitRatio}
                `}
                style={{

                  width:
                    `${cardWidth}%`,

                  borderRadius:
                    `${cardRadius}px`,

                  fontFamily:
                    fontFamily

                }}
              >

                {layout === "split" ? (

                  <>

                    <BusinessPreview />

                    <FormPreview />

                  </>

                ) : (

                  <div className="single-screen-preview">

                    <BusinessPreview />

                    <FormPreview />

                  </div>

                )}

              </div>

            </div>

          </main>

        </div>

      </div>
      {showDesktopPreview && (

  <div className="desktop-preview-overlay">

    <button
      type="button"
      className="desktop-preview-close"
      onClick={() => setShowDesktopPreview(false)}
    >
      ×
    </button>

    <div
      className="desktop-preview-full-page"
      style={{
        backgroundColor: pageBgColor,
        backgroundImage: pageBgImage
          ? `url(${pageBgImage})`
          : "none",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >

      <div
        className={`
          final-design-preview

          ${layout === "single"
            ? "single-preview-layout"
            : ""
          }

          ${businessPosition === "right"
            ? "business-preview-right"
            : ""
          }

          ratio-${splitRatio}
        `}
        style={{
          width: `${cardWidth}%`,
          borderRadius: `${cardRadius}px`,
          fontFamily: fontFamily
        }}
      >

        {layout === "split" ? (

          <>
            <BusinessPreview />
            <FormPreview />
          </>

        ) : (

          <div className="single-screen-preview">

            <BusinessPreview />
            <FormPreview />

          </div>

        )}

      </div>

    </div>

  </div>

)}
    </div>


)}





// ==========================================
// REUSABLE COLOR SETTING
// ==========================================

function ColorSetting({
  label,
  value,
  setter
}) {

  return (

    <div className="setting-control">

      <label>
        {label}
      </label>

      <div className="color-picker-row">

        <input
          type="color"
          value={value}
          onChange={(e) =>
            setter(e.target.value)
          }
        />

        <span>
          {value.toUpperCase()}
        </span>

      </div>

    </div>

  );

}


// ==========================================
// REUSABLE RANGE SETTING
// ==========================================

function RangeSetting({
  label,
  value,
  setter,
  min,
  max,
  step = 1,
  suffix = ""
}) {

  return (

    <div className="setting-control">

      <div className="range-label">

        <label>
          {label}
        </label>

        <span>
          {value}{suffix}
        </span>

      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) =>
          setter(Number(e.target.value))
        }
      />

    </div>

  );

}


// ==========================================
// REUSABLE OPTION BUTTON
// ==========================================

function OptionButton({
  text,
  active,
  onClick
}) {

  return (

    <button
      type="button"
      className={
        active
          ? "option-btn active"
          : "option-btn"
      }
      onClick={onClick}
    >

      {text}

    </button>

  );

}

export default CustomizeDesign;