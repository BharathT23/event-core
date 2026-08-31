import { useDraggable } from "@dnd-kit/core";

function DraggableField({ field = []}) {

  const {
    attributes,
    listeners,
    setNodeRef,
    transform
  } = useDraggable({
    id: field.id
  });

  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px,0)`
      : undefined
  };

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      className="field-card"
    >
      {field.label}
    </div>
  );
}

function FieldList({ fields }) {

  return (
    <div className="field-list">

      <div className="field-container">

        {fields.map(field => (

          <DraggableField
            key={field.id}
            field={field}
          />

        ))}

      </div>

    </div>
  );
}

export default FieldList;