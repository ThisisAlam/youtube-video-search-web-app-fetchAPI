const apiKey = 'AIzaSyDSnBlEBOz1flfqE1BK38DVUf7u3sCqQKI'
const query = 'mario movie'

async function searchVideo(inputQuery, apiKey){
    const res = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&q=${inputQuery}&type=video&maxResults=10&key=${apiKey}`)
    const data = await res.json()
    let videoArray = []
    console.log(data.items)
    data.items.forEach((video) => {
        videoArray.push(
            {
                "videoId" : video.id.videoId,
                "title" : video.snippet.title,
                "thumbnail" : video.snippet.thumbnails.medium.url,
                "videoLink" : `https://www.youtube.com/watch?v=${video.id.videoId}`
            },
        )
    })
    console.log(videoArray)
    renderVideos(videoArray)
}

function renderVideos(videoArray){
    const container = document.getElementById('video-results')

    const html = videoArray.map((video) => {
        return `
        <div class="video-card" data-id="${video.videoId}">
            <div class="thumbnail-container">
                <img src="${video.thumbnail}" alt-text="${video.title}" />
                <div class="play-btn">▶</div>   <!-- 👈 THIS is missing -->
                <a href="${video.videoLink}" target="_blank" class="yt-link">↗ Youtube</a>
            </div>
            <div class="video-info">
                <p>${video.title}</p>
            </div>
        </div>`
    }).join('')
    container.innerHTML = html 
    

    // PLAY VIDEO ON CLICK
    document.querySelectorAll(".video-card").forEach(card => {
        card.addEventListener("click", function () {
            const videoId = this.dataset.id;
            
            // 🔴 stop all currently playing videos
            document.querySelectorAll(".thumbnail-container").forEach(container => {
                const iframe = container.querySelector("iframe");
                if (iframe) {
                    container.innerHTML = `
                    <img src="${container.dataset.thumb}" />
                    `;
                }
            });
            
            const thumbnailContainer = this.querySelector(".thumbnail-container");

        // prevent reloading iframe if already playing
        if (thumbnailContainer.querySelector("iframe")) return;
        
        thumbnailContainer.innerHTML = `
        <iframe 
        width="100%" 
        height="100%"
        src="https://www.youtube.com/embed/${videoId}?autoplay=1"
        frameborder="0"
        allow="autoplay; encrypted-media"
        allowfullscreen>
        </iframe>`
    })
})

    // OPEN YOUTUBE LINK (separate button)
    // document.querySelectorAll(".yt-link").forEach(btn => {
    //     btn.addEventListener("click", function (e) {
        //         e.stopPropagation(); // prevent triggering video play
        //         window.open(this.dataset.link, "_blank");
        //     });
        // });
        
}
    
    const form = document.querySelector('form')
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const inputQuery = document.getElementById('search-input').value.trim()
        if(!inputQuery) return;
        searchVideo(inputQuery, apiKey)
        
    })