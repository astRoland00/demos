fetch("wav-list.json")
      .then(res => res.json())
      .then(files => {
        const container = document.getElementById("playlist");
        files.forEach(file => {
          const el = document.createElement("div");
          el.innerHTML = `
            <img src="demo.png">
            <p>${file}</p>
            <audio controls >
              <source src="songs/${file}" type="audio/wav">
            </audio>
          `;
          el.classList.add("song")
          container.appendChild(el);
        });
      });