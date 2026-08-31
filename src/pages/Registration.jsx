import { useState } from "react";
import { DndContext } from "@dnd-kit/core";
import { useNavigate } from "react-router-dom";
import {BusinessContext} from "../context/BusinessContext";
import { useContext } from "react";

import FieldList from "../components/FieldList";
import DropArea from "../components/DropArea";
import PreviewPanel from "../components/PreviewPanel";

import registerFields from "../data/registerFeature";

import "../styles/registration.css";

function Registration() {

  const{businessData} = useContext(BusinessContext);
  const navigate = useNavigate();

  const [selectedFields, setSelectedFields] = useState([]);

  function handleDragEnd(event) {

    const { active, over } = event;

    if (!over) return;

    if (over.id !== "drop-area") return;

    const field = registerFields.find(
      item => item.id === active.id
    );

    if (!field) return;

    setSelectedFields(prev => {

      if (prev.some(item => item.id === field.id))
        return prev;

      return [...prev, field];

    });

  }

  function handleGenerate() {

  navigate("/customize-design", {
    state: {
      businessData,
      selectedFields
    }
  });

}

  return (

    <DndContext onDragEnd={handleDragEnd}>

      <div className="builder-page">

        <div className="builder-card">

          <FieldList fields={registerFields} />

          <DropArea selectedFields={selectedFields} onGenerate={handleGenerate} setSelectedFields={setSelectedFields}/>

          <PreviewPanel selectedFields={selectedFields} />

        </div>

      </div>

    </DndContext>

  );

}

export default Registration;


