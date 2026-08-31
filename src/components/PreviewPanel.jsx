function PreviewPanel({ selectedFields = [] }) {

  function renderField(field) {

    switch (field.type) {

      case "text":
      case "email":
      case "password":
      case "number":
      case "tel":
      case "date":

        return (
          <input
            key={field.id}
            type={field.type}
            placeholder={field.label}
            disabled
          />
        );

      case "textarea":

        return (
          <textarea
            key={field.id}
            placeholder={field.label}
            disabled
          />
        );

      case "checkbox":

        return (
          <div
            key={field.id}
            className="preview-checkbox"
          >
            <input type="checkbox" disabled />
            <span>{field.label}</span>
          </div>
        );

        case "select":

            return (
              <select
                key={field.id}
                disabled
              >
                <option>
                  {field.label}
                </option>

                {field.options.map((item,index)=>(

                  <option key={index}>
                    {item}
                  </option>

                ))}

              </select>
            );

        case "range":

          return(

            <div
              key={field.id}
              className="range-box"
            >

              <label>
                {field.label}
              </label>

              <input
                type="range"
                min={field.min}
                max={field.max}
                disabled
              />

              <div className="range-values">

                <span>0 (Fresher)</span>

                <span>10+ Years</span>

              </div>

            </div>

          );

      case "button":

        return (
          <button
            key={field.id}
            className="preview-button"
          >
            {field.label}
          </button>
        );

      default:
        return null;

    }

  }

  return (

    <div className="preview-panel">

      <h2>Live Preview</h2>

      <h3 className="preview-title">
        Desktop Preview
      </h3>

      <div className="desktop-preview">

        {
          selectedFields.length === 0
          ?
          <p className="preview-text">
            Preview will appear here
          </p>
          :
          selectedFields.map(renderField)
        }

      </div>

      <h3 className="preview-title">
        Mobile Preview
      </h3>

      <div className="mobile-preview">

        {
          selectedFields.length === 0
          ?
          <p className="preview-text">
            Preview
          </p>
          :
          selectedFields.map(renderField)
        }

      </div>

    </div>

  );

}

export default PreviewPanel;