
import Editor from "@monaco-editor/react";

const CodeEditorPanel = ({ code, setCode }) => {
    return (
        <Editor
            height="100%"
            language="javascript"
            value={code}
            onChange={(value) => setCode(value)}
            theme="vs-dark"
            options={{
                fontSize: 14,
                minimap: { enabled: false },
                smoothScrolling: true,
            }}
        />
    );
};

export default CodeEditorPanel;