import { useEffect, useState } from "react";
import { type Editor } from "@tiptap/react";

export const useEditorState = (editor: Editor | null) => {
  const [, setState] = useState({});

  useEffect(() => {
    if (!editor) return;

    const update = () => setState({}); // trigger re-render
    editor.on("transaction", update);

    return () => {
      editor.off("transaction", update);
    };
  }, [editor]);

  return null;
};

 
