
import { useState } from "react";
import FileExplorer from "../components/FileExplorer";
import CodeEditorPanel from "../components/CodeEditorPanel";
import TerminalPanel from "../components/TerminalPanel";

const ProjectPage = () => {
    const [files] = useState([
        { name: "App.jsx", content: "console.log('Hello DevGeni');" },
        { name: "main.jsx", content: "import React from 'react';" },
    ]);

    const [selectedFile, setSelectedFile] = useState(files[0]);
    const [code, setCode] = useState(files[0].content);
    const [logs] = useState(["Project loaded...", "Ready to edit"]);

    return (
        <div className="flex h-screen bg-[#1e1e1e] text-white">

            <FileExplorer
                files={files}
                selectedFile={selectedFile}
                onSelect={(file) => {
                    setSelectedFile(file);
                    setCode(file.content);
                }}
            />

            <div className="flex flex-col flex-1">

                <div className="bg-[#2d2d2d] px-4 py-2 border-b border-gray-700 text-sm">
                    {selectedFile.name}
                </div>

                <div className="flex-1">
                    <CodeEditorPanel
                        file={selectedFile}
                        code={code}
                        setCode={setCode}
                    />
                </div>

                <TerminalPanel logs={logs} />
            </div>
        </div>
    );
};

export default ProjectPage;