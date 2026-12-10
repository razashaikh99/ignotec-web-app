const IconButton = ({ icon: Icon, iconClassName, strokeWidth, ...props }) => (
    <button type="button" {...props}>
        <Icon className={iconClassName} strokeWidth={strokeWidth} />
    </button>
);

export default IconButton;
