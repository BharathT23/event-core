import { useDroppable } from "@dnd-kit/core";

function DropArea({
  selectedFields = [],
  setSelectedFields,
  onGenerate
}) {

  const { setNodeRef } = useDroppable({
    id: "drop-area"
  });

  function handleRemove(id) {

    setSelectedFields(prev =>
      prev.filter(field => field.id !== id)
    );

  }

  return (

    <div className="drop-area">

      <h2>Form Builder</h2>

      <div
        ref={setNodeRef}
        className="drop-box"
      >

        {selectedFields.length === 0 ? (

          <p className="drop-text">
            Drag & Drop Fields Here
          </p>

        ) : (

          selectedFields.map(field => (

            <div
              key={field.id}
              className="drop-field"
            >

              <div className="field-name">
                {field.label}
              </div>

              <button
                className="remove-btn"
                onClick={() => handleRemove(field.id)}
              >
                ✖
              </button>

            </div>

          ))

        )}

      </div>

      <button
        className="generate-btn"
        onClick={onGenerate}
        disabled={selectedFields.length === 0}
      >
        Generate Form
      </button>

    </div>

  );

}

export default DropArea;