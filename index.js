const apiKey = 'AIzaSyA50Kag_ozLCPITkpcVRpe4Qc40mEUAO28'
// const newApiKey = 'YOUR API KEY HERE!'

async function searchVideo(inputQuery, apiKey){
    const res = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&q=${inputQuery}&type=video&maxResults=10&key=${apiKey}`)
    const data = await res.json()
      if (!data.items) {
        console.error("API failed:", data);
        return;
        }
    let videoArray = []
    console.log(data.items)
    let count = 1
    data.items.forEach((video) => {
        videoArray.push(
            {
                "videoId" : video.id.videoId,
                "title" : video.snippet.title,
                "thumbnail" : video.snippet.thumbnails.medium.url,
                "btnId" : count++,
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
            <div class="thumbnail-container" 
                data-thumb="${video.thumbnail}"
                data-alttext="${video.title}"
                data-href="${video.videoLink}">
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
        card.addEventListener("click", function(e) {
    
            // ✅ find if YouTube button was clicked
            const ytBtn = e.target.closest(".yt-link");
    
            if (ytBtn) {
                e.stopPropagation(); // prevent card click
    
                // if using <a href>, this is enough
                return;
    
                // If you were using a <button> then go with:
                // window.open(ytBtn.href, "_blank");
            }

            // 🔴 stop all currently playing videos
            document.querySelectorAll(".thumbnail-container").forEach(container => {
                const iframe = container.querySelector("iframe");
                if (iframe) {
                    console.log(container.dataset.thumb)
                    container.innerHTML = `
                    <img src="${container.dataset.thumb}" alt-text="${container.dataset.alttext}"/>
                    <div class="play-btn">▶</div>   <!-- 👈 THIS is missing -->
                    <a href="${container.dataset.href}" target="_blank" class="yt-link">↗ Youtube</a>
                    `
                }
            })

            // ✅ otherwise handle card click
            // console.log(this.dataset.id)
            const videoId = this.dataset.id;
    
            const container = this.querySelector(".thumbnail-container");
    
            if (container.querySelector("iframe")) return;
            
            container.innerHTML = `
                <iframe 
                    width="100%" 
                    height="100%"
                    src="https://www.youtube.com/embed/${videoId}?autoplay=1"
                    frameborder="0"
                    allow="autoplay; encrypted-media"
                    allowfullscreen>
                </iframe>
            `;
        });
    });
        
}

// Calling the Function
const form = document.querySelector('form')
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputQuery = document.getElementById('search-input').value.trim()
    if(!inputQuery) return;
    searchVideo(inputQuery, apiKey)
    
})