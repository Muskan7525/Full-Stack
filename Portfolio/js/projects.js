const furniLiveUrl = "https://gorgeous-sunshine-4aadd0.netlify.app";

const furniButton = document.getElementById("furniLive");

if (furniButton) {
  furniButton.href = furniLiveUrl;
  furniButton.target = "_blank";
  furniButton.rel = "noopener noreferrer";
}
