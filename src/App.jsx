import ControlledInput from "./components/ControlledInput";
import UpdateStateButton from "./components/UpdateStateButton";
import TextareaSelect from "./components/TextareaSelect";
import CheckboxRadio from "./components/CheckboxRadio";
import SingleStateForm from "./components/SingleStateForm";
import SubmitValidationForm from "./components/SubmitValidationForm";
import RealtimeValidationForm from "./components/RealtimeValidationForm";
import BiodataLatihanForm from "./components/BiodataLatihanForm";
import "./App.css";

export default function App() {
  return (
    <main className="container">
      <h1>Bab 9: React Form Processing</h1>
      <ControlledInput />
      <UpdateStateButton />
      <TextareaSelect />
      <CheckboxRadio />
      <SingleStateForm />
      <SubmitValidationForm />
      <RealtimeValidationForm />
      <BiodataLatihanForm />
    </main>
  );
}