const SectionContainer = ({ children, className = "" }) => (
    <div className={`mx-auto max-w-360 px-6 lg:px-14 ${className}`.trimEnd()}>{children}</div>
);

export default SectionContainer;
