const movies = [
  {
    title: "Featured Movie",
    year: "2026",
    genre: "Movie",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "South African Cinema",
    year: "2026",
    genre: "Drama",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Action Night",
    year: "2026",
    genre: "Action",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "The Big Screen",
    year: "2026",
    genre: "Entertainment",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80"
  }
];


function createMovieCard(movie) {
  return `
    <div class="movie-card">

      <img
        src="${movie.image}"
        alt="${movie.title}"
        class="w-full h-64 object-cover"
      >

      <div class="p-4">

        <h3 class="font-bold text-lg">
          ${movie.title}
        </h3>

        <p class="text-gray-500 text-sm mt-1">
          ${movie.year} • ${movie.genre}
        </p>

        <button
          class="southafree-button mt-4 w-full"
          onclick="watchMovie('${movie.title}')"
        >
          Watch
        </button>

      </div>

    </div>
  `;
}


function renderApp() {

  const root = document.getElementById("root");

  root.innerHTML = `

    <header
      class="border-b border-pink-100 bg-white sticky top-0 z-50"
    >

      <div
        class="max-w-7xl mx-auto px-5 py-4
               flex items-center justify-between"
      >

        <div class="southafree-name text-2xl">
          SouthaFree
        </div>

        <nav class="hidden md:flex gap-6 text-sm font-semibold">

          <a href="#" class="hover:text-pink-600">
            Home
          </a>

          <a href="#movies" class="hover:text-pink-600">
            Movies
          </a>

          <a href="#about" class="hover:text-pink-600">
            About
          </a>

        </nav>

        <button
          class="southafree-button"
          onclick="scrollToMovies()"
        >
          Browse
        </button>

      </div>

    </header>


    <main class="fade-in">

      <section
        class="bg-gradient-to-br
               from-pink-50
               via-white
               to-pink-100"
      >

        <div
          class="max-w-7xl mx-auto
                 px-5 py-24
                 text-center"
        >

          <p
            class="text-pink-600
                   font-bold
                   uppercase
                   tracking-widest
                   text-sm"
          >
            Welcome to
          </p>

          <h1
            class="southafree-name
                   text-5xl
                   md:text-7xl
                   mt-3"
          >
            SouthaFree
          </h1>

          <p
            class="max-w-2xl
                   mx-auto
                   mt-6
                   text-gray-600
                   text-lg"
          >
            Discover movies and entertainment
            through a clean South African-inspired
            streaming experience.
          </p>

          <button
            class="southafree-button mt-8"
            onclick="scrollToMovies()"
          >
            Explore Movies
          </button>

        </div>

      </section>


      <section
        id="movies"
        class="max-w-7xl mx-auto px-5 py-16"
      >

        <div
          class="flex items-center
                 justify-between
                 mb-8"
        >

          <div>

            <h2
              class="text-3xl
                     font-black"
            >
              Movies
            </h2>

            <p class="text-gray-500 mt-1">
              Explore our collection
            </p>

          </div>

        </div>


        <div
          class="grid
                 grid-cols-2
                 md:grid-cols-3
                 lg:grid-cols-4
                 gap-5"
        >

          ${movies.map(createMovieCard).join("")}

        </div>

      </section>


      <section
        id="about"
        class="bg-pink-50 py-16"
      >

        <div
          class="max-w-3xl
                 mx-auto
                 px-5
                 text-center"
        >

          <h2
            class="text-3xl
                   font-black"
          >
            About SouthaFree
          </h2>

          <p
            class="mt-4
                   text-gray-600
                   leading-relaxed"
          >
            SouthaFree is designed as a simple,
            modern entertainment platform with
            a clean pink-and-white interface.
          </p>

        </div>

      </section>

    </main>


    <footer
      class="border-t
             border-pink-100
             bg-white
             py-8"
    >

      <div
        class="max-w-7xl
               mx-auto
               px-5
               text-center
               text-gray-500
               text-sm"
      >

        <strong
          class="southafree-name"
        >
          SouthaFree
        </strong>

        <p class="mt-2">
          © 2026 SouthaFree
        </p>

      </div>

    </footer>

  `;
}


function scrollToMovies() {

  const section = document.getElementById("movies");

  if (section) {
    section.scrollIntoView({
      behavior: "smooth"
    });
  }

}


function watchMovie(title) {

  alert(
    `"${title}" selected.\n\n` +
    `A licensed video source can be connected here.`
  );

}


renderApp();