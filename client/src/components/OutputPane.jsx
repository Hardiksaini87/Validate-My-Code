export default function OutputPane({ srcDoc }) {
    return (
        <iframe
            srcDoc={srcDoc}
            title="Live Preview"
            sandbox="allow-scripts"
            frameBorder="0"
            width="100%"
            height="300px"
            style={{ background: '#fff' }}
        />
    );
}
