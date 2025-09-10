const btn = document.getElementById("newJokeBtn");

btn.addEventListener('click', async function(){
  

  
  let setupEl = document.getElementById("setup");
  let punchEl = document.getElementById("punchline");

  try {
    let response = fetch('https://v2.jokeapi.dev/joke/Any?type=twopart');
    if (!response.ok){
      throw new Error(`HTTP ${response.status}`);
    } 

    let data = response.json();

    setupEl.innerHTML = data.setup.toString();
    punchEl.innerHTML = data.delivery.toString();

  } catch (err) {
    console.error(err);
    '❗️ Something went wrong. Please try again.';
  }
});
