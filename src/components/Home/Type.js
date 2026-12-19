import React from "react";
import Typewriter from "typewriter-effect";
import { profile } from "../../data/content";

function Type() {
  return (
    <Typewriter
      options={{ strings: profile.roles, autoStart: true, loop: true, deleteSpeed: 40, delay: 60 }}
    />
  );
}
export default Type;
