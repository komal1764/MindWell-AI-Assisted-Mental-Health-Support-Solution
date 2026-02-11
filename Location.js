import { useEffect } from "react";

function Location() {
  useEffect(() => {
    window.location.href = "https://komal1764.github.io/mindwell/";
  }, []);

  return null; // nothing shown
}

export default Location;
