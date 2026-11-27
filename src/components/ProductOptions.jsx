function ProductOptions ({options =
[], shape = "square", type ="text",
selected, onChang }) {
    return (
        <div
        className="product-options">
            {options.map((option,index)=> ( 
                <button
            key={index}
            type="button"
            onClick={() =>
                onchange(option)}
                style={{
                    width: shape ===
                    "circle" ? "31px" :"46px",
                    height : shape ===
                    "circle" ? "31px" : "46px",
                    borderRadius: shape ===
                    "circle" ? "50%" : "4px",
            border: selected === option ? "2px solid #c92071" :"1px solid #ccc",
                    backgroundColor: type
                    === "color" ? option : "white",
                    cursor: "pointer"
                }}
                >
                    {type === "text" ? option : ""}

                </button>
            ))}
        </div>
    )
}
export default ProductOptions;