import { useRef } from "react";

declare global {
  interface Window {
    draggedNote?: HTMLDivElement;
  }
}

const NoteManager = () => {
  const typeOfNote = useRef<HTMLSelectElement | null>(null);
  const valueOfNote = useRef<HTMLInputElement | null>(null);
  const importantRef = useRef<HTMLDivElement | null>(null);
  const normalRef = useRef<HTMLDivElement | null>(null);
  const delayedRef = useRef<HTMLDivElement | null>(null);

  const allowDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop =
    (targetRef: React.RefObject<HTMLDivElement | null>) =>
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      if (window.draggedNote && targetRef.current) {
        targetRef.current.appendChild(window.draggedNote);
      }
    };

  const handleNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typeOfNote.current || !valueOfNote.current) return;

    const type = typeOfNote.current.value;
    const text = valueOfNote.current.value;

    if (!text.trim()) return;

    const nwdiv = document.createElement("div");
    nwdiv.innerText = text;
    nwdiv.className =
      "border p-3 rounded-lg bg-gray-100 text-slate-700 my-2 cursor-move text-center";
    nwdiv.draggable = true;

    nwdiv.addEventListener("dragstart", (e) => {
      e.dataTransfer?.setData("text/plain", "");
      window.draggedNote = nwdiv;
    });

    if (type === "important" && importantRef.current)
      importantRef.current.appendChild(nwdiv);
    if (type === "normal" && normalRef.current)
      normalRef.current.appendChild(nwdiv);
    if (type === "delayed" && delayedRef.current)
      delayedRef.current.appendChild(nwdiv);

    valueOfNote.current.value = "";
  };

  return (
    <div className="userCard flex flex-col gap-3 w-2/3 mx-auto bg-white rounded-lg my-[10px] p-8 text-slate-700 font-sans">
      <h1 className="text-pink-500 text-center font-bold text-lg">Note Manager</h1>

      <div className="input-card border flex flex-col gap-3 w-2/3 mx-auto bg-white rounded-lg p-8 text-slate-700 font-sans">
        <form className="flex flex-col justify-center" onSubmit={handleNoteSubmit}>
          <input
            className="border p-3 m-4 w-2/3 mx-auto rounded-xl"
            type="text"
            placeholder="Enter a new note"
            ref={valueOfNote}
          />
          <select
            className="p-4 border rounded-lg m-4 w-2/3 mx-auto text-center"
            ref={typeOfNote}
            defaultValue="normal"
          >
            <option value="important">important</option>
            <option value="normal">normal</option>
            <option value="delayed">delayed</option>
          </select>
          <button
            className="border bg-pink-400 text-white rounded-lg w-2/3 mx-auto p-4 hover:bg-pink-300"
            type="submit"
          >
            Add Note
          </button>
        </form>
      </div>

      <div className="grid grid-cols-3 gap-6 w-11/12 mx-auto my-10">
        <div
          ref={importantRef}
          onDragOver={allowDrop}
          onDrop={handleDrop(importantRef)}
          className="border flex flex-col gap-3 bg-white rounded-lg p-8 text-slate-700 font-sans"
        >
          <h3 className="text-gray-400 text-center">Important</h3>
        </div>

        <div
          ref={normalRef}
          onDragOver={allowDrop}
          onDrop={handleDrop(normalRef)}
          className="border flex flex-col gap-3 bg-white rounded-lg p-8 text-slate-700 font-sans"
        >
          <h3 className="text-gray-400 text-center">Normal</h3>
        </div>

        <div
          ref={delayedRef}
          onDragOver={allowDrop}
          onDrop={handleDrop(delayedRef)}
          className="border flex flex-col gap-3 bg-white rounded-lg p-8 text-slate-700 font-sans"
        >
          <h3 className="text-gray-400 text-center">Delayed</h3>
        </div>
      </div>
    </div>
  );
};

export default NoteManager;
