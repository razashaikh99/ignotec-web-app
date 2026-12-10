const Text = ({
    as: Element = "p",
    children, ...props
}) =>
    <Element {...props}>{children}</Element>;

export default Text;
