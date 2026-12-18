const variantes = {
    primary: "text-primary-950 bg-primary-500 border-primary-500 hover:bg-primary-700 focus:ring-primary-300",
    secondary: "text-secondary-950 bg-secondary-500 border-secondary-500 hover:bg-secondary-700 focus:ring-secondary-300",
    success: "text-success-950 bg-success-500 border-success-500 hover:bg-success-700 focus:ring-success-300",
    error: "text-error-950 bg-error-500 border-error-500 hover:bg-error-700 focus:ring-error-300",
    warning: "text-warning-950 bg-warning-500 border-warning-500 hover:bg-warning-700 focus:ring-warning-300",
};

const tallas = {
    xs: "text-xs px-2 py-1.5",
    s: "text-sm px-3 py-2.0",
    m: "text-md px-4 py-2.5",
    l: "text-lg px-5 py-3.0",
    xl: "text-xl px-6 py-3.5"
};

function Boton({children = "Boton JSX", variant = "primary", size = "xs", onClick}) {
    return (
        <button type="button" onClick={onClick}  className={`hover:text-white focus:ring-4 focus:outline-none font-medium leading-5 rounded-card text-sm px-4 py-2.5 ${variantes[variant]} ${tallas[size]}`}>
            {children}
        </button>
    );
}

export default Boton;