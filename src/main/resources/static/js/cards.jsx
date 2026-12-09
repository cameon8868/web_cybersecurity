import React from "react";

export default function Cards({Title, Text, Image}) {
  return (
    <div className="card">
      <img src={Image} alt={Title} />
      <h2>{Title}</h2>
      <p>{Text}</p>
    </div>
  );
}
