import React from "react";

const Heading = (props) => {
  return (
    <div className="mx-auto w-fit">
      <h2 className="text-zinc-800 text-3xl md:text-5xl font-bold">
        <span className="text-orange-500">{props.highlight}</span>{" "}
        {props.heading}
      </h2>
      <div className="w-25 h-1 bg-orange-400 md:mt-5 mt-3 ml-auto"></div>
    </div>
  );
};

export default Heading;
