chrome.runtime.onMessage.addListener((request) => {
  const body = document.body;

  switch (request.filter) {
    case "deuteranopia":
      body.style.filter = "contrast(120%) saturate(150%)";
      break;
    case "protanopia":
      body.style.filter = "hue-rotate(-30deg) saturate(130%)";
      break;
    case "tritanopia":
      body.style.filter = "hue-rotate(90deg) saturate(120%)";
      break;
    case "grayscale":
      body.style.filter = "grayscale(100%) contrast(120%)";
      break;
    default:
      body.style.filter = "none";
  }
});