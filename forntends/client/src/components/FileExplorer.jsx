

const FileExplorer = ({ files = [], onSelect, selectedFile }) => {
    return (
        <div className="w-60 bg-[#252526] text-gray-300 h-full p-3 border-r border-gray-700">
            <h2 className="text-xs uppercase mb-3 text-gray-400">Explorer</h2>

            {files.map((file, i) => (
                <div
                    key={i}
                    onClick={() => onSelect(file)}
                    className={`cursor-pointer px-3 py-2 rounded text-sm ${selectedFile?.name === file.name
                        ? "bg-[#37373d] text-white"
                        : "hover:bg-[#2a2d2e]"
                        }`}
                >
                    📄 {file.name}
                </div>
            ))}
        </div>
    );
};

export default FileExplorer;