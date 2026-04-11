const ProjectPreview = ({ url }) => {
    if (!url) return <div className="p-4">No Preview</div>;

    return (
        <iframe
            src={url}
            title="preview"
            className="w-full h-full border rounded"
        />
    );
};

export default ProjectPreview;