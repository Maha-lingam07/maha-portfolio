import React from "react";
import Logo from "./Logo";

function Pre(props) {
  return (
    <div id={props.load ? "preloader" : "preloader-none"} aria-hidden={!props.load}>
      {props.load && (
        <div className="preloader-inner">
          <Logo size={96} id="pre" />
          <div className="preloader-bar">
            <span />
          </div>
        </div>
      )}
    </div>
  );
}

export default Pre;
