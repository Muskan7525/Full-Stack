async function getNewJoke() {
  try {
    const responce = await fetch("https://v2.jokeapi.dev/joke/Any");
    const data = await responce.json();
    console.log(responce.status, responce.statusText);
    console.log(responce.ok);
    
    document.getElementById("setup").innerText = data.setup;
    document.getElementById("delivery").innerText = data.delivery;
  } catch (e) {
    console.log(e.message);
  } finally {
    console.log("API calling done");
  }
}
