import { useEffect, useRef } from "react";

const TerminalPages = ({ logs = [] }) => {
    const endRef = useRef(null);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [logs]);

    return (
        <div className="bg-black text-green-400 font-mono text-xs h-48 overflow-y-auto p-3 border-t border-gray-700">
            <div className="mb-2 text-gray-500">
                DevGeni Terminal v1.0
            </div>

            {logs.length === 0 ? (
                <div className="text-gray-600">No logs yet...</div>
            ) : (
                logs.map((log, i) => (
                    <div key={i} className="leading-5">
                        <span className="text-green-500">$</span> {log}
                    </div>
                ))
            )}

            <div ref={endRef} />
        </div>
    );
};

export default TerminalPages;