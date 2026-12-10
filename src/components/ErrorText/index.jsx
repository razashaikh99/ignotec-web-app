import Text from "../Text";

const ErrorText = ({ children, ...props }) => children && <Text {...props}>{children}</Text>;

export default ErrorText;
