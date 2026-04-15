document.addEventListener('DOMContentLoaded', () => {

    const artistData = [
        { 
            name: "Teto", 
            image: "./img/teto img.webp",
            spotifyUrl: "https://open.spotify.com/search/Teto"
        },
        { 
            name: "Sotam", 
            image: "./img/sotam img.jpg",
            spotifyUrl: "https://open.spotify.com/search/Sotam"
        },
        { 
            name: "BK", 
            image: "./img/bk img.webp",
            spotifyUrl: "https://open.spotify.com/search/BK"
        },
        { 
            name: "Baco Exu do Blues", 
            image: "./img/baco img.jpg",
            spotifyUrl: "https://open.spotify.com/search/Baco%20Exu%20do%20Blues"
        }
    ];

    const albumData = [
        { 
            name: "Colapso Global", 
            artist: "Teto", 
            image: "./img/album teto.jpg",
            spotifyUrl: "https://open.spotify.com/search/Colapso%20Global%20Teto"
        },
        { 
            name: "Fique o tempo que precisar", 
            artist: "Sotam", 
            image: "./img/sotam album.jpg",
            spotifyUrl: "https://open.spotify.com/search/Fique%20o%20tempo%20que%20precisar%20Sotam"
        },
        { 
            name: "Icarus", 
            artist: "BK", 
            image: "./img/album bk.jpeg",
            spotifyUrl: "https://open.spotify.com/search/Icarus%20BK"
        },
        { 
            name: "Bluesman", 
            artist: "Baco Exu do Blues", 
            image: "./img/baco album.jpeg",
            spotifyUrl: "https://open.spotify.com/search/Bluesman%20Baco%20Exu%20do%20Blues"
        }
    ];

    const artistsGrid = document.querySelector('.artists-grid');
    const albumsGrid = document.querySelector('.albums-grid');

    // ARTISTAS
    artistData.forEach(artist => {
        const card = document.createElement('div');
        card.classList.add('artist-card');

        card.innerHTML = `
            <a href="${artist.spotifyUrl}" target="_blank" rel="noopener noreferrer">
                <img src="${artist.image}" alt="${artist.name}">
                <h3>${artist.name}</h3>
                <p>Artista</p>
            </a>
        `;

        artistsGrid.appendChild(card);
    });

    // ÁLBUNS
    albumData.forEach(album => {
        const card = document.createElement('div');
        card.classList.add('album-card');

        card.innerHTML = `
            <a href="${album.spotifyUrl}" target="_blank" rel="noopener noreferrer">
                <img src="${album.image}" alt="${album.name}">
                <h3>${album.name}</h3>
                <p>${album.artist}</p>
            </a>
        `;

        albumsGrid.appendChild(card);
    });

});