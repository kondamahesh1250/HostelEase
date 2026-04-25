import React from "react";
import { ClipLoader } from "react-spinners";

const Loader = ({ title }) => {
  return (
    <div className="loader-container">
      <ClipLoader
        color={"#ffffff"}
        size={50}
        aria-label="Loading Spinner"
        data-testid="loader"
      />
      {title && <p style={{color:"#ffffff"}}>{title}</p>}
    </div>
  );
};

export default Loader;
